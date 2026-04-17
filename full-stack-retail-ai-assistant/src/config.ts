// =============================================================================
// Frontend Configuration — mirrors backend/config.py settings
// =============================================================================

/** Base URL of the FastAPI backend */
export const BASE_URL = "http://localhost:8000";

/** LLM model being used (display only on the frontend) */
export const MODEL_NAME = "gpt-4o-mini";

/** Path hint for where the API key is stored (shown in UI info panel) */
export const API_KEY_FILE = "backend/api_key.txt";

/** Default chat session prefix */
export const SESSION_PREFIX = "retail-session-";

/** Maximum messages to display in chat window before virtual scroll */
export const MAX_VISIBLE_MESSAGES = 200;

/** Polling interval for analytics refresh (ms) */
export const ANALYTICS_REFRESH_MS = 30_000;

/** App branding */
export const APP_NAME    = "RetailBot AI";
export const APP_TAGLINE = "Intelligent Customer Service Assistant";
export const APP_VERSION = "1.0.0";
