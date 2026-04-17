# =============================================================================
# Configuration File — Retail AI Customer Service Assistant
# =============================================================================

# Base URL for the LLM API endpoint
BASE_URL = "https://api.openai.com/v1"

# Model name to use for inference
MODEL_NAME = "gpt-4o-mini"

# Path to the file containing the API key (one line, plain text)
API_KEY_FILE = "api_key.txt"

# ── Server Settings ──────────────────────────────────────────────────────────
HOST = "0.0.0.0"
PORT = 8000

# ── Chat Settings ────────────────────────────────────────────────────────────
MAX_TOKENS = 1024
TEMPERATURE = 0.3          # Lower = more deterministic / factual
TOP_P = 0.9

# ── Retrieval / Catalog Settings ─────────────────────────────────────────────
MAX_PRODUCTS_IN_CONTEXT = 5   # How many catalog matches to inject per query
SIMILARITY_THRESHOLD = 0.30   # Cosine similarity cut-off (keyword fallback)

# ── Session Settings ─────────────────────────────────────────────────────────
MAX_HISTORY_TURNS = 10        # How many chat turns to keep in context window
