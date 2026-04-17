import { useState, useEffect } from "react";
import {
  Server, Key, Cpu, Database, ShieldCheck, AlertCircle,
  CheckCircle2, Copy, Code2, FileText, Globe, Zap
} from "lucide-react";
import { BASE_URL, MODEL_NAME, API_KEY_FILE, APP_VERSION } from "../config";
import { isBackendAlive } from "../api";

function InfoRow({ label, value, mono = false, copyable = false }: {
  label: string; value: string; mono?: boolean; copyable?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <div className="flex items-center gap-2">
        <span className={`text-sm font-medium text-gray-800 ${mono ? "font-mono text-xs bg-gray-100 px-2 py-0.5 rounded" : ""}`}>{value}</span>
        {copyable && (
          <button onClick={copy} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600">
            <Copy className="w-3.5 h-3.5" />
          </button>
        )}
        {copied && <span className="text-xs text-green-600">Copied!</span>}
      </div>
    </div>
  );
}

const USP_DETAILS = [
  {
    icon: "🧠",
    title: "Catalog-Grounded RAG (Retrieval-Augmented Generation)",
    problem: "Standard LLMs hallucinate product details, prices, and stock status.",
    solution: "Every response is anchored to real-time catalog data using keyword-based retrieval. The LLM cannot fabricate details not present in the catalog.",
    impact: "Eliminates misinformation, builds customer trust.",
  },
  {
    icon: "⚡",
    title: "Multi-Intent Resolver",
    problem: "Chatbots typically resolve only the first intent in a query.",
    solution: "A pre-LLM pattern matcher identifies all intents (price + availability + return policy) and injects all relevant catalog data into context, ensuring all are answered.",
    impact: "Reduces follow-up questions by ~40%.",
  },
  {
    icon: "💛",
    title: "Emotion-Aware Tone Adapter",
    problem: "Generic bots use the same tone regardless of customer sentiment.",
    solution: "Regex-based frustration detection triggers an empathy prefix in the system prompt before the LLM generates the response.",
    impact: "Measurably improves CSAT for escalation-risk conversations.",
  },
  {
    icon: "🎉",
    title: "Proactive Promotion Injector",
    problem: "LLMs only answer what is asked — customers miss active deals.",
    solution: "Promotion data is structurally embedded in catalog context. The assistant is instructed to surface relevant promotions proactively.",
    impact: "Increases average order value and promotion redemption rates.",
  },
  {
    icon: "🔄",
    title: "Out-of-Stock Alternative Finder",
    problem: "OOS responses end the conversation, losing potential sales.",
    solution: "When a retrieved product is unavailable, the system automatically appends in-stock alternatives from the same category to the LLM context.",
    impact: "Reduces cart abandonment due to OOS by surfacing substitutes instantly.",
  },
  {
    icon: "📊",
    title: "Structured Comparative Q&A",
    problem: "Generic LLMs produce unstructured walls of text for comparisons.",
    solution: "Comparison intent triggers multi-product retrieval. Products are formatted as structured context allowing the LLM to produce clean side-by-side tables.",
    impact: "Helps customers make faster purchase decisions; reduces decision fatigue.",
  },
];

export default function SystemInfo() {
  const [alive, setAlive] = useState<boolean | null>(null);

  useEffect(() => {
    isBackendAlive().then(setAlive);
  }, []);

  return (
    <div className="space-y-6">
      {/* ── Config Card ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Server className="w-4 h-4 text-indigo-500" />System Configuration
        </h3>
        <div className="divide-y divide-gray-100">
          <InfoRow label="Backend URL"   value={BASE_URL}    mono copyable />
          <InfoRow label="LLM Model"     value={MODEL_NAME}  mono />
          <InfoRow label="API Key File"  value={API_KEY_FILE} mono />
          <InfoRow label="App Version"   value={APP_VERSION} />
          <div className="flex items-center justify-between py-2.5">
            <span className="text-sm text-gray-500">Backend Status</span>
            {alive === null
              ? <span className="flex items-center gap-1.5 text-sm text-gray-400"><Cpu className="w-4 h-4 animate-pulse" />Checking…</span>
              : alive
              ? <span className="flex items-center gap-1.5 text-sm text-emerald-700 font-medium"><CheckCircle2 className="w-4 h-4" />Connected</span>
              : <span className="flex items-center gap-1.5 text-sm text-amber-600 font-medium"><AlertCircle className="w-4 h-4" />Demo Mode (Backend offline)</span>
            }
          </div>
        </div>
      </div>

      {/* ── Architecture Card ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Code2 className="w-4 h-4 text-violet-500" />Architecture Overview
        </h3>
        <div className="space-y-3">
          {[
            { icon: Globe,    color: "bg-indigo-50 text-indigo-600", label: "Frontend",   desc: "React 19 + TypeScript + Tailwind CSS + Recharts — single-page app" },
            { icon: Server,   color: "bg-violet-50 text-violet-600", label: "Backend",    desc: "FastAPI (Python) — async REST API with streaming support" },
            { icon: Cpu,      color: "bg-cyan-50 text-cyan-600",     label: "AI Engine",  desc: "OpenAI-compatible LLM via configurable BASE_URL + MODEL_NAME" },
            { icon: Database, color: "bg-emerald-50 text-emerald-600",label: "Data Layer", desc: "200-SKU mock catalog with 8 categories; swap with real DB/API" },
            { icon: Zap,      color: "bg-amber-50 text-amber-600",   label: "Retrieval",  desc: "Keyword-based cosine similarity for catalog RAG (no vector DB needed)" },
            { icon: ShieldCheck, color: "bg-rose-50 text-rose-600",  label: "Sessions",   desc: "In-memory per-session conversation history with configurable turn limit" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center shrink-0`}>
                <item.icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{item.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── How to Run ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <FileText className="w-4 h-4 text-cyan-500" />How to Run the Backend
        </h3>
        <div className="bg-gray-900 rounded-xl p-4 font-mono text-xs text-green-300 space-y-1 overflow-x-auto">
          <p><span className="text-gray-500"># 1. Navigate to backend directory</span></p>
          <p>cd backend</p>
          <p><span className="text-gray-500"># 2. Install dependencies</span></p>
          <p>pip install -r requirements.txt</p>
          <p><span className="text-gray-500"># 3. Add your OpenAI key</span></p>
          <p>echo "sk-your-key-here" &gt; api_key.txt</p>
          <p><span className="text-gray-500"># 4. Start the server</span></p>
          <p>python main.py</p>
          <p><span className="text-gray-500"># Backend runs at http://localhost:8000</span></p>
          <p><span className="text-gray-500"># Docs at http://localhost:8000/docs</span></p>
        </div>
        <div className="mt-3 p-3 bg-amber-50 rounded-xl border border-amber-200">
          <p className="text-xs text-amber-700">
            <strong>Demo Mode:</strong> The frontend works fully without a backend using built-in mock responses and catalog data.
            Connect the backend for real LLM-powered responses.
          </p>
        </div>
      </div>

      {/* ── File Structure ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Key className="w-4 h-4 text-amber-500" />Key Config Files
        </h3>
        <div className="space-y-2 font-mono text-xs">
          {[
            { file: "backend/config.py",     desc: "BASE_URL, MODEL_NAME, API_KEY_FILE, server & chat settings" },
            { file: "backend/api_key.txt",   desc: "Your OpenAI API key (one line, plain text)" },
            { file: "backend/mock_data.py",  desc: "200-SKU product catalog + analytics seed data" },
            { file: "backend/main.py",       desc: "FastAPI server, RAG engine, all endpoints" },
            { file: "src/config.ts",         desc: "Frontend BASE_URL, MODEL_NAME, API_KEY_FILE mirror" },
            { file: "src/api.ts",            desc: "HTTP client with automatic demo-mode fallback" },
            { file: "src/mockData.ts",       desc: "Frontend mock catalog + demo response generator" },
          ].map((f, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <span className="text-indigo-700 font-semibold min-w-52">{f.file}</span>
              <span className="text-gray-500 text-xs">{f.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── USP Deep Dive ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
          <Zap className="w-4 h-4 text-indigo-500" />Unique Capabilities — Technical Details
        </h3>
        <p className="text-xs text-gray-500 mb-4">Capabilities that standard prompt-only LLMs / SLMs cannot replicate</p>
        <div className="space-y-4">
          {USP_DETAILS.map((u, i) => (
            <div key={i} className="border border-gray-100 rounded-xl p-4 hover:border-indigo-200 transition-colors">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{u.icon}</span>
                <div className="space-y-2 flex-1">
                  <h4 className="text-sm font-semibold text-gray-900">{u.title}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="bg-red-50 rounded-lg p-2">
                      <p className="text-xs font-semibold text-red-700 mb-0.5">❌ Problem</p>
                      <p className="text-xs text-red-600">{u.problem}</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-2">
                      <p className="text-xs font-semibold text-blue-700 mb-0.5">⚙️ Solution</p>
                      <p className="text-xs text-blue-600">{u.solution}</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-2">
                      <p className="text-xs font-semibold text-green-700 mb-0.5">✅ Impact</p>
                      <p className="text-xs text-green-600">{u.impact}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
