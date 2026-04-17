import React, { useState, useRef, useEffect, useCallback } from "react";
import { Send, Trash2, RefreshCw, Sparkles, ChevronDown, ThumbsUp, ThumbsDown, Copy, Bot, User, Zap, Tag } from "lucide-react";
import { ChatMessage, sendChat, fetchSampleQueries, clearSession, submitFeedback } from "../api";
import { Product } from "../mockData";

// ── Markdown-lite renderer ────────────────────────────────────────────────────
function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  const nodes: React.ReactNode[] = [];
  let tableRows: string[][] = [];
  let inTable = false;

  const flushTable = () => {
    if (tableRows.length < 2) { tableRows = []; inTable = false; return; }
    const headers = tableRows[0];
    const body    = tableRows.slice(2);
    nodes.push(
      <div key={`tbl-${nodes.length}`} className="overflow-x-auto my-2">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-indigo-50">
            <tr>{headers.map((h,i) => <th key={i} className="px-3 py-2 text-left font-semibold text-indigo-800 border-b border-gray-200">{h.trim()}</th>)}</tr>
          </thead>
          <tbody>
            {body.map((row, ri) => (
              <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                {row.map((cell, ci) => <td key={ci} className="px-3 py-2 border-b border-gray-100 text-gray-700">{cell.trim()}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableRows = []; inTable = false;
  };

  lines.forEach((line, i) => {
    if (line.startsWith("|")) {
      inTable = true;
      tableRows.push(line.split("|").filter((_, idx, arr) => idx > 0 && idx < arr.length - 1));
      return;
    }
    if (inTable) flushTable();

    const key = `ln-${i}`;
    const inline = (txt: string): React.ReactNode => {
      const parts: React.ReactNode[] = [];
      let rem = txt;
      const patterns: [RegExp, (m: RegExpMatchArray) => React.ReactNode][] = [
        [/\*\*(.+?)\*\*/,  m => <strong key={Math.random()} className="font-semibold text-gray-900">{m[1]}</strong>],
        [/~~(.+?)~~/,      m => <del key={Math.random()} className="text-gray-400">{m[1]}</del>],
        [/\*(.+?)\*/,      m => <em key={Math.random()} className="italic">{m[1]}</em>],
        [/`(.+?)`/,        m => <code key={Math.random()} className="bg-gray-100 px-1 rounded text-xs font-mono text-purple-700">{m[1]}</code>],
      ];
      while (rem) {
        let earliest: { idx: number; len: number; node: React.ReactNode } | null = null;
        for (const [re, fn] of patterns) {
          const m = rem.match(re);
          if (m && m.index !== undefined) {
            if (!earliest || m.index < earliest.idx) {
              earliest = { idx: m.index, len: m[0].length, node: fn(m) };
            }
          }
        }
        if (!earliest) { parts.push(rem); break; }
        if (earliest.idx > 0) parts.push(rem.slice(0, earliest.idx));
        parts.push(earliest.node);
        rem = rem.slice(earliest.idx + earliest.len);
      }
      return parts;
    };

    if (line.startsWith("# "))     nodes.push(<h2 key={key} className="text-base font-bold text-gray-900 mt-2">{inline(line.slice(2))}</h2>);
    else if (line.startsWith("## ")) nodes.push(<h3 key={key} className="text-sm font-bold text-gray-800 mt-1">{inline(line.slice(3))}</h3>);
    else if (line.startsWith("- ") || line.startsWith("• ")) nodes.push(
      <li key={key} className="ml-4 list-disc text-gray-700">{inline(line.slice(2))}</li>
    );
    else if (line.trim() === "") nodes.push(<div key={key} className="h-2" />);
    else nodes.push(<p key={key} className="text-gray-800 leading-relaxed">{inline(line)}</p>);
  });

  if (inTable) flushTable();
  return nodes;
}

// ── Product Card (inline in chat) ─────────────────────────────────────────────
function ProductCard({ product }: { product: Product }) {
  const disc = Math.round(((product.price - product.discounted_price) / product.price) * 100);
  const stockColor =
    product.availability === "In Stock"   ? "text-emerald-600 bg-emerald-50" :
    product.availability === "Low Stock"  ? "text-amber-600 bg-amber-50"     :
    "text-red-600 bg-red-50";

  return (
    <div className="border border-gray-200 rounded-xl p-3 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-indigo-600 font-medium">{product.brand} · {product.sku}</p>
          <p className="text-sm font-semibold text-gray-900 truncate">{product.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-bold text-indigo-700">₹{product.discounted_price.toLocaleString('en-IN')}</span>
            {disc > 0 && (
              <>
                <span className="text-xs text-gray-400 line-through">₹{product.price.toLocaleString('en-IN')}</span>
                <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium">{disc}% off</span>
              </>
            )}
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-medium shrink-0 ${stockColor}`}>
          {product.availability}
        </span>
      </div>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-1">
          <span className="text-yellow-400 text-xs">{"★".repeat(Math.round(product.rating))}</span>
          <span className="text-xs text-gray-500">{product.rating} ({product.review_count.toLocaleString()})</span>
        </div>
        {product.promotion && (
          <span className="flex items-center gap-1 text-xs text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full">
            <Tag className="w-3 h-3" />{product.promotion.split(" ").slice(0,3).join(" ")}…
          </span>
        )}
      </div>
    </div>
  );
}

// ── Message Bubble ────────────────────────────────────────────────────────────
function MessageBubble({ msg, onFeedback }: { msg: ChatMessage; onFeedback: (id: string, rating: number) => void }) {
  const isUser = msg.role === "user";
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(msg.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"} group`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
        isUser ? "bg-indigo-600" : "bg-gradient-to-br from-violet-500 to-indigo-600"
      }`}>
        {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
      </div>

      {/* Content */}
      <div className={`max-w-[80%] ${isUser ? "items-end" : "items-start"} flex flex-col gap-1`}>
        <div className={`rounded-2xl px-4 py-3 text-sm ${
          isUser
            ? "bg-indigo-600 text-white rounded-tr-sm"
            : "bg-white border border-gray-200 shadow-sm rounded-tl-sm"
        }`}>
          {isUser
            ? <p>{msg.content}</p>
            : <div className="space-y-1">{renderMarkdown(msg.content)}</div>
          }
        </div>

        {/* Product cards */}
        {!isUser && msg.products && msg.products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg mt-1">
            {msg.products.slice(0, 4).map(p => <ProductCard key={p.sku} product={p} />)}
          </div>
        )}

        {/* Meta row */}
        <div className={`flex items-center gap-2 text-xs text-gray-400 ${isUser ? "flex-row-reverse" : ""}`}>
          <span>{msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          {msg.intent && !isUser && (
            <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full flex items-center gap-1">
              <Zap className="w-2.5 h-2.5" />{msg.intent}
            </span>
          )}
          {msg.response_time_ms && !isUser && (
            <span className="text-gray-300">{msg.response_time_ms}ms</span>
          )}
          {msg.demo_mode && !isUser && (
            <span className="text-amber-500 font-medium">Demo</span>
          )}
        </div>

        {/* Action buttons (assistant only) */}
        {!isUser && (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={copy} className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 transition-colors" title="Copy">
              <Copy className="w-3.5 h-3.5" />
            </button>
            {copied && <span className="text-xs text-green-600">Copied!</span>}
            <button onClick={() => onFeedback(msg.id, 1)} className="p-1 hover:bg-green-50 rounded text-gray-400 hover:text-green-600 transition-colors" title="Helpful">
              <ThumbsUp className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => onFeedback(msg.id, 0)} className="p-1 hover:bg-red-50 rounded text-gray-400 hover:text-red-500 transition-colors" title="Not helpful">
              <ThumbsDown className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Typing Indicator ──────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="bg-white border border-gray-200 shadow-sm rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="flex gap-1 items-center h-5">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main Chat Window ──────────────────────────────────────────────────────────
interface ChatWindowProps {
  sessionId: string;
  onSessionReset: () => void;
}

export default function ChatWindow({ sessionId, onSessionReset }: ChatWindowProps) {
  const [messages, setMessages]     = useState<ChatMessage[]>([]);
  const [input, setInput]           = useState("");
  const [loading, setLoading]       = useState(false);
  const [sampleQs, setSampleQs]     = useState<string[]>([]);
  const [showScroll, setShowScroll] = useState(false);
  const bottomRef  = useRef<HTMLDivElement>(null);
  const inputRef   = useRef<HTMLTextAreaElement>(null);
  const scrollRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchSampleQueries().then(setSampleQs);
    // Welcome message
    setMessages([{
      id: "welcome",
      role: "assistant",
      content: "👋 Hi there! I'm **RetailBot**, your AI-powered shopping assistant.\n\nI can help you with:\n- Product details, pricing & availability\n- Return & exchange policies\n- Personalized recommendations\n- Price comparisons\n- Ongoing promotions & deals\n\nWhat can I help you find today?",
      timestamp: new Date(),
    }]);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setShowScroll(el.scrollHeight - el.scrollTop - el.clientHeight > 200);
  }, []);

  const scrollToBottom = () => bottomRef.current?.scrollIntoView({ behavior: "smooth" });

  const sendMessage = async (text = input.trim()) => {
    if (!text || loading) return;
    setInput("");
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await sendChat(sessionId, text);
      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: res.reply,
        products: res.products,
        intent: res.intent,
        response_time_ms: res.response_time_ms,
        timestamp: new Date(),
        demo_mode: res.demo_mode,
      };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        role: "assistant",
        content: "⚠️ Sorry, I encountered an error. Please try again in a moment.",
        timestamp: new Date(),
      }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const handleFeedback = async (msgId: string, rating: number) => {
    await submitFeedback(sessionId, msgId, rating === 1 ? 5 : 1);
  };

  const resetChat = async () => {
    await clearSession(sessionId);
    onSessionReset();
    setMessages([{
      id: "welcome-r",
      role: "assistant",
      content: "✨ Chat cleared! I'm ready to help you with any product questions. What are you looking for?",
      timestamp: new Date(),
    }]);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 text-sm">RetailBot AI</h2>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-gray-500">Online · Ready to help</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs text-gray-400 font-mono bg-gray-100 px-2 py-1 rounded-lg">{sessionId.slice(-8)}</span>
          <button onClick={resetChat} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors" title="Clear chat">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} onScroll={handleScroll} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <MessageBubble key={msg.id} msg={msg} onFeedback={handleFeedback} />
        ))}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Scroll to bottom */}
      {showScroll && (
        <button onClick={scrollToBottom} className="absolute bottom-32 right-6 w-8 h-8 bg-white border border-gray-200 shadow-md rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </button>
      )}

      {/* Sample Queries */}
      {messages.length <= 1 && sampleQs.length > 0 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><Sparkles className="w-3 h-3" />Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {sampleQs.slice(0, 5).map((q, i) => (
              <button key={i} onClick={() => sendMessage(q)}
                className="text-xs bg-white border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-gray-600 hover:text-indigo-700 px-3 py-1.5 rounded-full transition-colors">
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-3">
        <div className="flex gap-2 items-end">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about products, prices, availability, returns…"
              rows={1}
              className="w-full resize-none border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent pr-10 max-h-28 bg-gray-50"
              style={{ minHeight: "48px" }}
            />
          </div>
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="w-11 h-11 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-colors shrink-0"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2 text-center">Press Enter to send · Shift+Enter for new line</p>
      </div>
    </div>
  );
}
