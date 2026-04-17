import { useState, useEffect, useCallback } from "react";
import {
  Bot, BarChart3, Package, Settings, Menu, X,
  Sparkles, Activity, MessageSquare, TrendingUp, ShieldCheck, Bell
} from "lucide-react";
import ChatWindow from "./components/ChatWindow";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import ProductCatalog from "./components/ProductCatalog";
import SystemInfo from "./components/SystemInfo";
import { SESSION_PREFIX, APP_NAME, APP_TAGLINE } from "./config";
import { isBackendAlive } from "./api";

// ── Generate session ID ───────────────────────────────────────────────────────
function newSessionId() {
  return `${SESSION_PREFIX}${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// ── Nav tabs ──────────────────────────────────────────────────────────────────
const TABS = [
  { id: "chat",      label: "Chat",      icon: MessageSquare, badge: null },
  { id: "analytics", label: "Analytics", icon: BarChart3,     badge: null },
  { id: "catalog",   label: "Catalog",   icon: Package,       badge: "200" },
  { id: "system",    label: "System",    icon: Settings,      badge: null },
] as const;

type TabId = typeof TABS[number]["id"];

// ── Stats for header ──────────────────────────────────────────────────────────
const HEADER_STATS = [
  { label: "Queries Today",    value: "1,470",  icon: Activity,  color: "text-indigo-400" },
  { label: "Resolution Rate",  value: "92.4%",  icon: ShieldCheck, color: "text-emerald-400" },
  { label: "Avg Response",     value: "1.8s",   icon: TrendingUp, color: "text-cyan-400" },
];

export default function App() {
  const [activeTab, setActiveTab]   = useState<TabId>("chat");
  const [sessionId, setSessionId]   = useState(newSessionId);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [backendLive, setBackendLive] = useState<boolean | null>(null);
  const [notifShown, setNotifShown]   = useState(false);

  useEffect(() => {
    isBackendAlive().then(alive => {
      setBackendLive(alive);
      if (!alive && !notifShown) setNotifShown(true);
    });
  }, []);

  const resetSession = useCallback(() => setSessionId(newSessionId()), []);

  const navTo = (tab: TabId) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-['Inter',sans-serif] flex flex-col">
      {/* ── Demo-mode notification banner ── */}
      {notifShown && backendLive === false && (
        <div className="bg-amber-500 text-amber-950 text-xs px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-3.5 h-3.5" />
            <span><strong>Demo Mode:</strong> Backend server not detected. Running with built-in mock data. Start <code className="bg-amber-400 px-1 rounded">backend/main.py</code> for live LLM responses.</span>
          </div>
          <button onClick={() => setNotifShown(false)}><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* ── Top Header ── */}
      <header className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-900 text-white">
        <div className="max-w-screen-2xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo + title */}
          <div className="flex items-center gap-3">
            <button className="md:hidden p-1.5 hover:bg-white/10 rounded-lg" onClick={() => setSidebarOpen(s => !s)}>
              <Menu className="w-5 h-5" />
            </button>
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-base leading-tight tracking-tight">{APP_NAME}</h1>
              <p className="text-indigo-300 text-xs">{APP_TAGLINE}</p>
            </div>
          </div>

          {/* Live stats (desktop) */}
          <div className="hidden lg:flex items-center gap-6">
            {HEADER_STATS.map((s, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center gap-1.5 justify-center">
                  <s.icon className={`w-3.5 h-3.5 ${s.color}`} />
                  <span className="font-bold text-sm">{s.value}</span>
                </div>
                <p className="text-indigo-300 text-xs">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Status badge */}
          <div className="flex items-center gap-3">
            {backendLive !== null && (
              <span className={`hidden sm:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium ${
                backendLive
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${backendLive ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
                {backendLive ? "Live Mode" : "Demo Mode"}
              </span>
            )}
            <div className="flex items-center gap-1.5 bg-white/10 border border-white/20 px-3 py-1.5 rounded-xl">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span className="text-xs font-medium">AI-Powered</span>
            </div>
          </div>
        </div>

        {/* ── Tab Navigation ── */}
        <div className="max-w-screen-2xl mx-auto px-4">
          <nav className="flex gap-1 pb-0">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => navTo(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-xl transition-all ${
                  activeTab === tab.id
                    ? "bg-gray-100 text-indigo-700"
                    : "text-indigo-200 hover:text-white hover:bg-white/10"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
                {tab.badge && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                    activeTab === tab.id ? "bg-indigo-100 text-indigo-700" : "bg-white/20 text-white"
                  }`}>{tab.badge}</span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ── Mobile sidebar overlay ── */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setSidebarOpen(false)}>
          <div className="bg-indigo-900 w-64 h-full p-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <span className="text-white font-semibold">Navigation</span>
              <button onClick={() => setSidebarOpen(false)}><X className="w-5 h-5 text-white" /></button>
            </div>
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => navTo(tab.id)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium mb-1 ${
                  activeTab === tab.id ? "bg-white text-indigo-700" : "text-indigo-200 hover:bg-white/10"
                }`}>
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {tab.badge && <span className="ml-auto text-xs bg-white/20 text-white px-1.5 py-0.5 rounded-full">{tab.badge}</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Main Content ── */}
      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-4 py-4">
        {/* Chat */}
        {activeTab === "chat" && (
          <div className="flex gap-4 h-[calc(100vh-180px)]">
            {/* Chat panel */}
            <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden min-h-0">
              <ChatWindow sessionId={sessionId} onSessionReset={resetSession} />
            </div>

            {/* Right info panel (desktop) */}
            <div className="hidden xl:flex flex-col gap-4 w-72">
              {/* Quick stats */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-500" />Live Metrics
                </h3>
                <div className="space-y-3">
                  {[
                    { label: "Queries Today",    value: "1,470",  color: "bg-indigo-500" },
                    { label: "Resolution Rate",  value: "92.4%",  color: "bg-emerald-500" },
                    { label: "Avg Response",     value: "1.8s",   color: "bg-cyan-500" },
                    { label: "CSAT Score",       value: "4.5/5",  color: "bg-amber-500" },
                    { label: "Agent hrs saved",  value: "312h",   color: "bg-violet-500" },
                  ].map((m, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${m.color}`} />
                      <span className="text-xs text-gray-600 flex-1">{m.label}</span>
                      <span className="text-xs font-bold text-gray-800">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Capability badges */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-violet-500" />AI Capabilities
                </h3>
                <div className="space-y-2">
                  {[
                    { label: "Multi-Intent Resolver",   icon: "⚡", active: true },
                    { label: "Catalog-Grounded RAG",    icon: "🧠", active: true },
                    { label: "Emotion-Aware Tone",      icon: "💛", active: true },
                    { label: "Promo Injector",          icon: "🎉", active: true },
                    { label: "OOS Alternatives",        icon: "🔄", active: true },
                    { label: "Comparative Q&A",         icon: "📊", active: true },
                  ].map((cap, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <span>{cap.icon}</span>
                      <span className="text-gray-600 flex-1">{cap.label}</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick nav */}
              <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl border border-indigo-100 p-4">
                <p className="text-xs font-semibold text-indigo-700 mb-2">Try asking:</p>
                <div className="space-y-1.5">
                  {[
                    "Price of air fryer?",
                    "Compare headphones vs earbuds",
                    "Return policy for electronics?",
                    "Gift for a 5-year-old?",
                    "Products under ₹500",
                  ].map((q, i) => (
                    <p key={i} className="text-xs text-indigo-600 cursor-default bg-white/60 rounded-lg px-2 py-1.5 border border-indigo-100">
                      💬 {q}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analytics */}
        {activeTab === "analytics" && (
          <div className="overflow-y-auto" style={{ maxHeight: "calc(100vh - 160px)" }}>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900">Analytics Dashboard</h2>
              <p className="text-sm text-gray-500">Real-time insights on AI assistant performance & customer engagement</p>
            </div>
            <AnalyticsDashboard />
          </div>
        )}

        {/* Catalog */}
        {activeTab === "catalog" && (
          <div className="overflow-y-auto" style={{ maxHeight: "calc(100vh - 160px)" }}>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900">Product Catalog</h2>
              <p className="text-sm text-gray-500">Browse 200+ SKUs across 8 categories — the same data powering the AI assistant</p>
            </div>
            <ProductCatalog />
          </div>
        )}

        {/* System */}
        {activeTab === "system" && (
          <div className="overflow-y-auto" style={{ maxHeight: "calc(100vh - 160px)" }}>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900">System Information</h2>
              <p className="text-sm text-gray-500">Configuration, architecture overview, USP technical details & setup guide</p>
            </div>
            <SystemInfo />
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between text-xs text-gray-400">
          <span>{APP_NAME} v1.0.0 — Retail AI Customer Service Assistant</span>
          <div className="flex items-center gap-4">
            <span>200 SKUs · 8 Categories · 6 Unique USPs</span>
            <span className={`flex items-center gap-1 font-medium ${backendLive ? "text-emerald-500" : "text-amber-500"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${backendLive ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
              {backendLive ? "Backend Connected" : "Demo Mode"}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
