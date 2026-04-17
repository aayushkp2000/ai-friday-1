import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area
} from "recharts";
import {
  TrendingUp, MessageSquare, Clock, CheckCircle, AlertTriangle,
  Users, RefreshCw, Star, Zap, ShieldCheck, Brain, ArrowUpRight
} from "lucide-react";
import { fetchAnalytics } from "../api";

const PALETTE = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"];

// ── KPI Card ──────────────────────────────────────────────────────────────────
function KpiCard({ icon: Icon, label, value, sub, color, trend }: {
  icon: React.ElementType; label: string; value: string; sub?: string;
  color: string; trend?: { val: number; label: string };
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {trend && (
          <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            trend.val >= 0 ? "text-emerald-700 bg-emerald-50" : "text-red-600 bg-red-50"
          }`}>
            <ArrowUpRight className={`w-3 h-3 ${trend.val < 0 ? "rotate-180" : ""}`} />
            {Math.abs(trend.val)}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm font-medium text-gray-700 mt-0.5">{label}</p>
        {sub && <p className="text-xs text-gray-500 mt-1">{sub}</p>}
      </div>
    </div>
  );
}

// ── USP Card ──────────────────────────────────────────────────────────────────
const USPs = [
  {
    icon: Brain,
    title: "Catalog-Grounded RAG",
    desc: "Every answer is grounded in live catalog data — zero hallucinations about price or stock.",
    color: "bg-indigo-500",
    tag: "Anti-Hallucination"
  },
  {
    icon: Zap,
    title: "Multi-Intent Resolver",
    desc: "Handles compound queries like \"price, stock, and return policy\" in a single response.",
    color: "bg-violet-500",
    tag: "Efficiency"
  },
  {
    icon: ShieldCheck,
    title: "Emotion-Aware Tone Adapter",
    desc: "Detects customer frustration and auto-switches to an empathetic response tone.",
    color: "bg-cyan-500",
    tag: "CX Innovation"
  },
  {
    icon: Star,
    title: "Proactive Promo Injector",
    desc: "Surfaces relevant discounts & promotions even when the customer doesn't ask.",
    color: "bg-amber-500",
    tag: "Revenue Driver"
  },
  {
    icon: RefreshCw,
    title: "OOS Alternative Finder",
    desc: "Out-of-stock? Instantly recommends the closest available alternative, preventing lost sales.",
    color: "bg-emerald-500",
    tag: "Retention"
  },
  {
    icon: MessageSquare,
    title: "Comparative Q&A Engine",
    desc: "Structured side-by-side product comparison — a capability standard LLM chatbots lack.",
    color: "bg-rose-500",
    tag: "Decision Support"
  },
];

// ── Custom Tooltip ─────────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 shadow-lg rounded-xl p-3 text-sm">
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
          {p.name}: <strong>{typeof p.value === "number" && p.value > 100 ? p.value.toLocaleString() : p.value}</strong>
        </p>
      ))}
    </div>
  );
};

export default function AnalyticsDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics().then(d => { setData(d); setLoading(false); });
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
    </div>
  );

  return (
    <div className="space-y-6 p-1">
      {/* ── KPI Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard icon={MessageSquare} label="Queries Today"    value={data.queries_today.toLocaleString()} sub="↑12% vs last week" color="bg-indigo-500" trend={{val:12, label:"vs last week"}} />
        <KpiCard icon={CheckCircle}  label="Resolution Rate"  value={`${data.resolution_rate}%`}          sub="AI resolved"       color="bg-emerald-500" trend={{val:4.2, label:"vs baseline"}} />
        <KpiCard icon={Clock}        label="Avg Response Time" value={`${data.avg_response_time_sec}s`}   sub="Instant AI replies" color="bg-cyan-500" trend={{val:78, label:"faster than human"}} />
        <KpiCard icon={AlertTriangle} label="Escalation Rate" value={`${data.escalation_rate}%`}         sub="Routed to agents"   color="bg-amber-500" trend={{val:-3.1, label:"improving"}} />
        <KpiCard icon={Users}        label="Agent Hours Saved" value={`${data.agent_hours_saved_week}h`} sub="This week"          color="bg-violet-500" trend={{val:22, label:"vs last week"}} />
        <KpiCard icon={Star}         label="CSAT Score"        value={data.csat_trend.at(-1)?.score ?? "—"} sub="Customer satisfaction" color="bg-rose-500" trend={{val:41, label:"vs baseline"}} />
      </div>

      {/* ── Charts Row 1 ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily query volume */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-indigo-500" />Daily Query Volume (7 days)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={data.daily_queries} margin={{ top:5, right:10, left:0, bottom:0 }}>
              <defs>
                <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gradResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="day" tick={{ fontSize:12 }} />
              <YAxis tick={{ fontSize:12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" iconSize={8} />
              <Area type="monotone" dataKey="total"    name="Total Queries" stroke="#6366f1" fill="url(#gradTotal)"    strokeWidth={2} dot={{ r:4, fill:"#6366f1" }} />
              <Area type="monotone" dataKey="resolved" name="AI Resolved"   stroke="#10b981" fill="url(#gradResolved)" strokeWidth={2} dot={{ r:4, fill:"#10b981" }} />
              <Bar    dataKey="escalated" name="Escalated" fill="#f59e0b" radius={[4,4,0,0]} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Intent Distribution */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2"><Brain className="w-4 h-4 text-violet-500" />Intent Distribution</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie data={data.intent_distribution} dataKey="count" nameKey="intent" cx="50%" cy="50%" outerRadius={80} innerRadius={50} paddingAngle={3}>
                  {data.intent_distribution.map((_: any, i: number) => (
                    <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => v.toLocaleString()} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {data.intent_distribution.map((d: any, i: number) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ background: PALETTE[i % PALETTE.length] }} />
                  <span className="text-xs text-gray-600 flex-1 truncate">{d.intent}</span>
                  <span className="text-xs font-semibold text-gray-800">{d.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Charts Row 2 ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CSAT Trend */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2"><Star className="w-4 h-4 text-amber-500" />CSAT Score Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data.csat_trend} margin={{ top:5, right:10, left:0, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize:12 }} />
              <YAxis domain={[2.5, 5]} tick={{ fontSize:12 }} tickFormatter={v => `${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="score" name="CSAT (out of 5)" stroke="#f59e0b" strokeWidth={3} dot={{ r:5, fill:"#f59e0b", strokeWidth:2, stroke:"#fff" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Queried Products */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-cyan-500" />Top Queried Products</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.top_products_queried} layout="vertical" margin={{ top:0, right:30, left:10, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
              <XAxis type="number" tick={{ fontSize:11 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize:11 }} width={120} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="queries" name="Queries" radius={[0,6,6,0]}>
                {data.top_products_queried.map((_: any, i: number) => (
                  <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── USP Showcase ── */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-indigo-500" />
          <h3 className="font-semibold text-gray-800 text-lg">Unique Capabilities</h3>
          <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">USPs not available in standard LLMs</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {USPs.map((usp, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl ${usp.color} flex items-center justify-center shrink-0`}>
                  <usp.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-sm font-semibold text-gray-900">{usp.title}</h4>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{usp.tag}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{usp.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
