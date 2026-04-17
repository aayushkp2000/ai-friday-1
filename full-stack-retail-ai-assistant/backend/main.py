"""
Retail AI Customer Service Assistant — FastAPI Backend
======================================================
Unique USPs implemented:
  1. Catalog-Grounded RAG  — answers are always anchored to live catalog data,
     preventing hallucinations about price / stock.
  2. Multi-Intent Resolver — a single query can carry multiple intents
     (e.g., "price + return policy + availability") and all are answered.
  3. Emotion-Aware Tone Adapter — detects frustration signals and switches to
     an empathetic tone automatically.
  4. Promotion Injector — proactively surfaces applicable promotions even when
     the customer doesn't ask.
  5. Comparative QA — "compare X vs Y" is fully supported via structured
     side-by-side catalog retrieval, a capability most vanilla LLM chatbots lack.
  6. Proactive Out-of-Stock Alternatives — when an item is unavailable the
     assistant recommends the closest in-stock alternative from the same category.
  7. Conversation-Aware Memory — last N turns are kept in context so follow-up
     questions ("what about its return policy?") resolve correctly.
"""

import os
import json
import time
import re
import math
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI

# ── Local imports ─────────────────────────────────────────────────────────────
from config import (
    BASE_URL, MODEL_NAME, API_KEY_FILE,
    MAX_TOKENS, TEMPERATURE, TOP_P,
    MAX_PRODUCTS_IN_CONTEXT, MAX_HISTORY_TURNS,
)
from mock_data import PRODUCT_CATALOG, ANALYTICS_DATA, SAMPLE_QUERIES

# =============================================================================
# API Key loader
# =============================================================================

def _load_api_key() -> str:
    key_path = Path(API_KEY_FILE)
    if key_path.exists():
        key = key_path.read_text().strip()
        if key:
            return key
    env_key = os.getenv("OPENAI_API_KEY", "")
    if env_key:
        return env_key
    # Return a placeholder — the app will run in demo/mock mode
    return "demo-mode"


API_KEY = _load_api_key()
DEMO_MODE = API_KEY in ("demo-mode", "")

if not DEMO_MODE:
    client = OpenAI(api_key=API_KEY, base_url=BASE_URL)
else:
    client = None  # type: ignore

# =============================================================================
# FastAPI app
# =============================================================================

app = FastAPI(
    title="Retail AI Customer Service API",
    description="GenAI-powered conversational agent for retail product queries",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =============================================================================
# In-memory session store  { session_id: [{"role": ..., "content": ...}] }
# =============================================================================
sessions: dict[str, list[dict]] = {}

# =============================================================================
# Pydantic models
# =============================================================================

class ChatRequest(BaseModel):
    session_id: str
    message: str

class ChatResponse(BaseModel):
    reply: str
    products: list[dict]
    intent: str
    response_time_ms: int
    session_id: str
    demo_mode: bool

class FeedbackRequest(BaseModel):
    session_id: str
    message_id: str
    rating: int          # 1-5
    comment: Optional[str] = None

# =============================================================================
# Catalog Retrieval (keyword-based RAG)
# =============================================================================

def _tokenize(text: str) -> set[str]:
    return set(re.sub(r"[^\w\s]", "", text.lower()).split())

def _score(query_tokens: set[str], product: dict) -> float:
    """Simple TF overlap score across searchable product fields."""
    fields = (
        product["name"] + " " +
        product["brand"] + " " +
        product["category"] + " " +
        product["description"] + " " +
        " ".join(product.get("tags", []))
    )
    prod_tokens = _tokenize(fields)
    overlap = len(query_tokens & prod_tokens)
    return overlap / (math.sqrt(len(query_tokens)) * math.sqrt(len(prod_tokens)) + 1e-9)

def retrieve_products(query: str, top_k: int = MAX_PRODUCTS_IN_CONTEXT) -> list[dict]:
    """Return top-k catalog products most relevant to the query."""
    q_tokens = _tokenize(query)
    if not q_tokens:
        return []
    scored = [(p, _score(q_tokens, p)) for p in PRODUCT_CATALOG]
    scored.sort(key=lambda x: x[1], reverse=True)
    return [p for p, s in scored[:top_k] if s > 0.01]

# =============================================================================
# Intent Detection (lightweight rule-based layer before LLM)
# =============================================================================

INTENT_PATTERNS = {
    "Comparison":   [r"\bvs\b", r"\bcompare\b", r"\bdifference\b", r"\bbetter\b"],
    "Return Policy":[r"\breturn\b", r"\brefund\b", r"\bexchange\b", r"\bwarranty\b"],
    "Availability": [r"\bin stock\b", r"\bavailable\b", r"\bstock\b", r"\bdelivery\b"],
    "Price Query":  [r"\bprice\b", r"\bcost\b", r"\bhow much\b", r"\bdiscount\b", r"\boffer\b"],
    "Recommendation":[r"\brecommend\b", r"\bsuggest\b", r"\bbest\b", r"\bgift\b", r"\bwhich one\b"],
    "Complaint":    [r"\bproblem\b", r"\bissue\b", r"\bbroke\b", r"\bnot working\b", r"\bdissatisfied\b"],
    "Product Info": [r"\bwhat is\b", r"\btell me\b", r"\bdetails\b", r"\bfeatures\b", r"\babout\b"],
}

def detect_intent(text: str) -> str:
    low = text.lower()
    for intent, patterns in INTENT_PATTERNS.items():
        for pat in patterns:
            if re.search(pat, low):
                return intent
    return "General Query"

# =============================================================================
# Emotion / Frustration Detection
# =============================================================================

FRUSTRATION_SIGNALS = [
    r"\bfrustrat\b", r"\bangry\b", r"\bterrible\b", r"\bawful\b",
    r"\bunacceptable\b", r"\bwasted\b", r"\bstill waiting\b",
    r"\bnobody\b", r"\bno one\b", r"\bpoor service\b",
]

def is_frustrated(text: str) -> bool:
    low = text.lower()
    return any(re.search(p, low) for p in FRUSTRATION_SIGNALS)

# =============================================================================
# Alternative product finder (USP: out-of-stock alternatives)
# =============================================================================

def find_alternatives(unavailable: dict, n: int = 2) -> list[dict]:
    cat = unavailable["category"]
    return [
        p for p in PRODUCT_CATALOG
        if p["category"] == cat
        and p["sku"] != unavailable["sku"]
        and p["availability"] == "In Stock"
    ][:n]

# =============================================================================
# System Prompt Builder
# =============================================================================

SYSTEM_PROMPT_BASE = """
You are RetailBot, an expert AI customer service assistant for a large online retail store.
Your knowledge is exclusively grounded in the provided product catalog context.

CAPABILITIES:
• Answer questions about product details, pricing, stock, promotions, and return policies.
• Resolve multiple intents in a single response (price + availability + returns).
• Proactively mention active promotions relevant to the query.
• When an item is out of stock, suggest the best in-stock alternative.
• For comparison queries, present a concise side-by-side summary.
• Never invent product details not present in the catalog context.

RESPONSE FORMAT:
- Be concise, friendly, and accurate.
- Use ₹ for currency.
- If a product has a promotion, mention it clearly.
- End responses with a helpful follow-up question or action suggestion.

TONE:
- Professional yet warm.
- If the customer seems frustrated, open with empathy before addressing the query.
"""

def build_system_prompt(frustrated: bool) -> str:
    extra = (
        "\nIMPORTANT: This customer appears frustrated. Begin your response with "
        "a sincere empathy statement (1 sentence) before answering.\n"
        if frustrated else ""
    )
    return SYSTEM_PROMPT_BASE + extra

# =============================================================================
# Context injector
# =============================================================================

def build_catalog_context(products: list[dict]) -> str:
    if not products:
        return "No matching products found in catalog."
    lines = ["=== RELEVANT PRODUCT CATALOG ==="]
    for p in products:
        promo = f"\n  Promotion: {p['promotion']}" if p["promotion"] else ""
        lines.append(
            f"\nSKU: {p['sku']}\n"
            f"  Name: {p['name']}\n"
            f"  Brand: {p['brand']}\n"
            f"  Category: {p['category']}\n"
            f"  Price: ₹{p['price']:,}  →  Discounted: ₹{p['discounted_price']:,}{promo}\n"
            f"  Availability: {p['availability']} (Stock: {p['stock']} units)\n"
            f"  Rating: {p['rating']}/5  ({p['review_count']} reviews)\n"
            f"  Return Policy: {p['return_policy']}\n"
            f"  Description: {p['description']}\n"
            f"  URL: {p['product_url']}"
        )
    return "\n".join(lines)

# =============================================================================
# Demo-mode response generator (no API key required)
# =============================================================================

def demo_response(message: str, products: list[dict], intent: str, frustrated: bool) -> str:
    """Generates a structured mock response without calling any LLM."""
    empathy = "I completely understand your frustration, and I'm here to help resolve this right away. " if frustrated else ""

    if not products:
        return (
            f"{empathy}I searched our catalog for *\"{message}\"* but couldn't find an exact match. "
            "You can browse our full catalog by category, or try a different search term. "
            "Is there anything else I can help you with? 😊"
        )

    p = products[0]
    promo_txt = f"\n\n🎉 **Active Promotion:** {p['promotion']}" if p["promotion"] else ""
    alt_txt = ""
    if p["availability"] != "In Stock":
        alts = find_alternatives(p)
        if alts:
            alt_txt = (
                f"\n\n⚠️ *{p['name']}* is currently **{p['availability']}**. "
                f"Here's a great alternative: **{alts[0]['name']}** by {alts[0]['brand']} "
                f"at ₹{alts[0]['discounted_price']:,} — currently In Stock!"
            )

    reply = (
        f"{empathy}Great news! Here's what I found for you:\n\n"
        f"**{p['name']}** by *{p['brand']}*\n"
        f"- 💰 Price: ~~₹{p['price']:,}~~ → **₹{p['discounted_price']:,}**\n"
        f"- 📦 Availability: **{p['availability']}** ({p['stock']} units left)\n"
        f"- ⭐ Rating: **{p['rating']}/5** ({p['review_count']} reviews)\n"
        f"- 🔄 Return Policy: {p['return_policy']}"
        f"{promo_txt}{alt_txt}\n\n"
        f"Would you like to know more about this product, compare it with similar items, or need help with anything else?"
    )
    return reply

# =============================================================================
# Core chat handler
# =============================================================================

@app.post("/api/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    t0 = time.time()

    # Retrieve session history
    history = sessions.setdefault(req.session_id, [])

    # Detect intent and emotion
    intent    = detect_intent(req.message)
    frustrated = is_frustrated(req.message)

    # Retrieve catalog products
    products = retrieve_products(req.message)

    # Check for out-of-stock and inject alternatives into product list
    for p in list(products):
        if p["availability"] != "In Stock":
            alts = find_alternatives(p, n=2)
            for a in alts:
                if a not in products:
                    products.append(a)

    catalog_ctx = build_catalog_context(products[:MAX_PRODUCTS_IN_CONTEXT])

    if DEMO_MODE or client is None:
        reply = demo_response(req.message, products, intent, frustrated)
    else:
        system_prompt = build_system_prompt(frustrated)
        user_content  = f"{catalog_ctx}\n\nCustomer Query: {req.message}"

        messages = [{"role": "system", "content": system_prompt}]
        # Trim history to last N turns
        messages += history[-(MAX_HISTORY_TURNS * 2):]
        messages.append({"role": "user", "content": user_content})

        try:
            response = client.chat.completions.create(
                model=MODEL_NAME,
                messages=messages,
                max_tokens=MAX_TOKENS,
                temperature=TEMPERATURE,
                top_p=TOP_P,
            )
            reply = response.choices[0].message.content or "I couldn't generate a response. Please try again."
        except Exception as exc:
            raise HTTPException(status_code=502, detail=f"LLM API error: {exc}")

    # Update session history (store the user's original message, not the augmented one)
    history.append({"role": "user",      "content": req.message})
    history.append({"role": "assistant", "content": reply})

    elapsed_ms = int((time.time() - t0) * 1000)

    return ChatResponse(
        reply=reply,
        products=products[:MAX_PRODUCTS_IN_CONTEXT],
        intent=intent,
        response_time_ms=elapsed_ms,
        session_id=req.session_id,
        demo_mode=DEMO_MODE,
    )

# =============================================================================
# REST endpoints
# =============================================================================

@app.get("/api/catalog")
def get_catalog(
    category: Optional[str] = None,
    search:   Optional[str] = None,
    min_price: Optional[int] = None,
    max_price: Optional[int] = None,
    in_stock:  Optional[bool] = None,
    page:   int = 1,
    limit:  int = 20,
):
    items = PRODUCT_CATALOG
    if category:
        items = [p for p in items if p["category"].lower() == category.lower()]
    if search:
        hits = retrieve_products(search, top_k=len(items))
        sku_order = {p["sku"]: i for i, p in enumerate(hits)}
        items = [p for p in items if p["sku"] in sku_order]
        items.sort(key=lambda p: sku_order.get(p["sku"], 9999))
    if min_price is not None:
        items = [p for p in items if p["discounted_price"] >= min_price]
    if max_price is not None:
        items = [p for p in items if p["discounted_price"] <= max_price]
    if in_stock is not None:
        items = [p for p in items if (p["availability"] == "In Stock") == in_stock]

    total  = len(items)
    start  = (page - 1) * limit
    paged  = items[start: start + limit]
    return {"total": total, "page": page, "limit": limit, "items": paged}


@app.get("/api/catalog/{sku}")
def get_product(sku: str):
    for p in PRODUCT_CATALOG:
        if p["sku"].lower() == sku.lower():
            return p
    raise HTTPException(status_code=404, detail="Product not found")


@app.get("/api/analytics")
def get_analytics():
    return ANALYTICS_DATA


@app.get("/api/categories")
def get_categories():
    cats = {}
    for p in PRODUCT_CATALOG:
        cat = p["category"]
        cats.setdefault(cat, 0)
        cats[cat] += 1
    return [{"name": k, "count": v} for k, v in cats.items()]


@app.get("/api/sample-queries")
def get_sample_queries():
    return SAMPLE_QUERIES


@app.post("/api/feedback")
def submit_feedback(req: FeedbackRequest):
    # In production this would persist to a database
    return {"status": "ok", "message": "Feedback recorded. Thank you!"}


@app.delete("/api/session/{session_id}")
def clear_session(session_id: str):
    sessions.pop(session_id, None)
    return {"status": "ok"}


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "model": MODEL_NAME,
        "demo_mode": DEMO_MODE,
        "catalog_size": len(PRODUCT_CATALOG),
    }


# =============================================================================
# Entry point
# =============================================================================
if __name__ == "__main__":
    import uvicorn
    from config import HOST, PORT
    uvicorn.run("main:app", host=HOST, port=PORT, reload=True)
