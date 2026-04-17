// =============================================================================
// API Service Layer
// =============================================================================
import axios from "axios";
import { BASE_URL } from "./config";
import { generateDemoResponse, MOCK_CATALOG, MOCK_ANALYTICS, MOCK_CATEGORIES, MOCK_SAMPLE_QUERIES, Product } from "./mockData";

const http = axios.create({ baseURL: BASE_URL, timeout: 15000 });

let _backendAlive: boolean | null = null;

async function isBackendAlive(): Promise<boolean> {
  if (_backendAlive !== null) return _backendAlive;
  try {
    await http.get("/api/health", { timeout: 2000 });
    _backendAlive = true;
  } catch {
    _backendAlive = false;
  }
  return _backendAlive;
}

// ── Chat ─────────────────────────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  products?: Product[];
  intent?: string;
  response_time_ms?: number;
  timestamp: Date;
  demo_mode?: boolean;
}

export async function sendChat(
  sessionId: string,
  message: string
): Promise<{ reply: string; products: Product[]; intent: string; response_time_ms: number; demo_mode: boolean }> {
  const alive = await isBackendAlive();
  if (!alive) {
    const t0 = Date.now();
    await new Promise(r => setTimeout(r, 400 + Math.random() * 600));
    const { reply, products, intent } = generateDemoResponse(message);
    return { reply, products, intent, response_time_ms: Date.now() - t0, demo_mode: true };
  }
  const res = await http.post("/api/chat", { session_id: sessionId, message });
  return res.data;
}

// ── Catalog ──────────────────────────────────────────────────────────────────
export async function fetchCatalog(params?: {
  category?: string;
  search?: string;
  min_price?: number;
  max_price?: number;
  in_stock?: boolean;
  page?: number;
  limit?: number;
}): Promise<{ total: number; page: number; limit: number; items: Product[] }> {
  const alive = await isBackendAlive();
  if (!alive) {
    let items = [...MOCK_CATALOG];
    if (params?.category) items = items.filter(p => p.category === params.category);
    if (params?.search)   items = items.filter(p => p.name.toLowerCase().includes(params.search!.toLowerCase()) || p.brand.toLowerCase().includes(params.search!.toLowerCase()));
    if (params?.in_stock) items = items.filter(p => p.availability === "In Stock");
    if (params?.min_price != null) items = items.filter(p => p.discounted_price >= params.min_price!);
    if (params?.max_price != null) items = items.filter(p => p.discounted_price <= params.max_price!);
    const page = params?.page ?? 1;
    const limit = params?.limit ?? 12;
    const start = (page - 1) * limit;
    return { total: items.length, page, limit, items: items.slice(start, start + limit) };
  }
  const res = await http.get("/api/catalog", { params });
  return res.data;
}

// ── Analytics ─────────────────────────────────────────────────────────────────
export async function fetchAnalytics(): Promise<typeof MOCK_ANALYTICS> {
  const alive = await isBackendAlive();
  if (!alive) return MOCK_ANALYTICS;
  const res = await http.get("/api/analytics");
  return res.data;
}

// ── Categories ────────────────────────────────────────────────────────────────
export async function fetchCategories(): Promise<{ name: string; count: number }[]> {
  const alive = await isBackendAlive();
  if (!alive) return MOCK_CATEGORIES;
  const res = await http.get("/api/categories");
  return res.data;
}

// ── Sample Queries ────────────────────────────────────────────────────────────
export async function fetchSampleQueries(): Promise<string[]> {
  const alive = await isBackendAlive();
  if (!alive) return MOCK_SAMPLE_QUERIES;
  const res = await http.get("/api/sample-queries");
  return res.data;
}

// ── Feedback ──────────────────────────────────────────────────────────────────
export async function submitFeedback(sessionId: string, messageId: string, rating: number, comment?: string) {
  const alive = await isBackendAlive();
  if (!alive) return { status: "ok" };
  const res = await http.post("/api/feedback", { session_id: sessionId, message_id: messageId, rating, comment });
  return res.data;
}

// ── Clear Session ─────────────────────────────────────────────────────────────
export async function clearSession(sessionId: string) {
  const alive = await isBackendAlive();
  if (!alive) return;
  await http.delete(`/api/session/${sessionId}`);
}

export { isBackendAlive };
