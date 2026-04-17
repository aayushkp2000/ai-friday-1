# RetailBot AI — Backend

## Quick Start

```bash
cd backend
pip install -r requirements.txt

# Add your OpenAI API key
echo "sk-your-key-here" > api_key.txt

# Start the server
python main.py
# → http://localhost:8000
# → Swagger UI: http://localhost:8000/docs
```

## Configuration Files

| File | Purpose |
|------|---------|
| `config.py` | `BASE_URL`, `MODEL_NAME`, `API_KEY_FILE` + server/chat settings |
| `api_key.txt` | OpenAI API key (one line, plain text) |
| `mock_data.py` | 200-SKU product catalog + analytics seed data |
| `main.py` | FastAPI server, RAG engine, all API endpoints |

## Key Config Variables (`config.py`)

```python
BASE_URL     = "https://api.openai.com/v1"    # LLM API endpoint
MODEL_NAME   = "gpt-4o-mini"                   # Model to use
API_KEY_FILE = "api_key.txt"                   # API key file path
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat` | Send a chat message |
| GET | `/api/catalog` | Browse product catalog (filterable) |
| GET | `/api/catalog/{sku}` | Get single product by SKU |
| GET | `/api/analytics` | Dashboard analytics data |
| GET | `/api/categories` | List all categories |
| GET | `/api/sample-queries` | Sample customer questions |
| POST | `/api/feedback` | Submit message feedback |
| DELETE | `/api/session/{id}` | Clear chat history |
| GET | `/api/health` | Server health check |

## Unique USPs Implemented

1. **Catalog-Grounded RAG** — Keyword-based similarity retrieval anchors all LLM responses to real catalog data
2. **Multi-Intent Resolver** — Pattern matching detects compound intents before LLM call
3. **Emotion-Aware Tone Adapter** — Frustration signals modify the system prompt automatically
4. **Proactive Promotion Injector** — Promotion data is always surfaced in context
5. **OOS Alternative Finder** — Out-of-stock products trigger automatic alternative retrieval
6. **Structured Comparative Q&A** — Multi-product retrieval for side-by-side comparisons

## Demo Mode

If `api_key.txt` is missing or contains the placeholder, the backend runs in demo mode
with mock LLM responses. The frontend also has a built-in demo mode that works without
any backend at all.
