
"use client";
import { Competitor } from "@/data/competitors";
import { ExternalLink, Building2, Calendar, DollarSign, Users, Tag, Globe, Zap } from "lucide-react";

const CATEGORY_COLORS: Record<string, string> = {
  "Workflow Automation": "#10b981",
  "AI Workflow Automation": "#06b6d4",
  "AI Agent Framework": "#8b5cf6",
  "AI Agent Platform": "#a78bfa",
  "AI Agent / Computer Use": "#ec4899",
  "AI Agent / Browser Automation": "#f59e0b",
  "AI Workforce Platform": "#14b8a6",
  "AI Automation Platform": "#84cc16",
  "AI Orchestration / Durable Execution": "#6366f1",
  "AI Process Learning": "#f97316",
  "Enterprise AI Platform": "#3b82f6",
  "Enterprise AI Automation": "#2563eb",
  "RPA / Enterprise Automation": "#ef4444",
  "Foundation AI / Agents": "#d946ef",
  "Enterprise AI / LLM": "#0ea5e9",
};

export function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] || "#6366f1";
}

interface Props {
  competitor: Competitor;
  onClose: () => void;
}

export default function CompetitorTooltip({ competitor: c, onClose }: Props) {
  const color = getCategoryColor(c.category);

  return (
    <div
      className="animate-fade-in-up"
      style={{
        width: 380,
        maxHeight: 520,
        overflowY: "auto",
        background: "linear-gradient(135deg, #0f0f23 0%, #1a1a3e 100%)",
        border: `1px solid ${color}40`,
        borderRadius: 16,
        boxShadow: `0 25px 60px rgba(0,0,0,0.7), 0 0 40px ${color}20`,
        padding: 0,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ padding: "16px 20px 12px", borderBottom: `1px solid ${color}30`, position: "relative" }}>
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 12, right: 12,
            background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 6,
            color: "#94a3b8", cursor: "pointer", width: 24, height: 24,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
          }}
        >✕</button>

        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 10,
            background: `${color}20`, border: `1px solid ${color}50`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, flexShrink: 0,
          }}>
            {c.name.charAt(0)}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#f1f5f9", lineHeight: 1.3 }}>
              {c.name}
            </h3>
            <span style={{
              display: "inline-block", marginTop: 4, padding: "2px 8px",
              background: `${color}20`, border: `1px solid ${color}40`,
              borderRadius: 20, fontSize: 11, color, fontWeight: 600,
            }}>
              {c.category}
            </span>
          </div>
        </div>

        <p style={{ margin: "10px 0 0", fontSize: 12, color: "#94a3b8", lineHeight: 1.5 }}>
          {c.description}
        </p>
      </div>

      {/* Meta Info */}
      <div style={{ padding: "12px 20px", borderBottom: `1px solid ${color}20` }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {[
            { icon: "📍", label: c.hq },
            { icon: "📅", label: `Founded ${c.founded}` },
            { icon: "👥", label: c.employees },
            { icon: "🏷️", label: c.stage },
            { icon: "💰", label: c.latest_valuation },
            { icon: "🌍", label: c.regions.join(", ") },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 12 }}>{item.icon}</span>
              <span style={{ fontSize: 11, color: "#94a3b8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Newest Products */}
      <div style={{ padding: "12px 20px", borderBottom: `1px solid ${color}20` }}>
        <h4 style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: color, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          🚀 Newest Products
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {c.newest_products.map((p, i) => (
            <a
              key={i}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block", padding: "8px 10px",
                background: "rgba(255,255,255,0.03)", borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.07)",
                textDecoration: "none", transition: "all 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = `${color}15`)}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0" }}>{p.name}</span>
                <span style={{ fontSize: 10, color: color, flexShrink: 0 }}>↗</span>
              </div>
              <p style={{ margin: "3px 0 0", fontSize: 11, color: "#64748b", lineHeight: 1.4 }}>{p.desc}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Funding */}
      <div style={{ padding: "12px 20px", borderBottom: `1px solid ${color}20` }}>
        <h4 style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: color, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          💸 Funding Rounds
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {c.funding.map((f, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0" }}>{f.round}</span>
                <span style={{ fontSize: 11, color: "#64748b", marginLeft: 6 }}>· {f.source}</span>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#10b981" }}>{f.amount}</span>
                <span style={{ display: "block", fontSize: 10, color: "#64748b" }}>{f.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Notes + Tags */}
      <div style={{ padding: "12px 20px" }}>
        <p style={{ margin: "0 0 10px", fontSize: 11, color: "#94a3b8", lineHeight: 1.5, fontStyle: "italic" }}>
          💡 {c.key_notes}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {c.tags.map((tag, i) => (
            <span key={i} style={{
              padding: "2px 8px", borderRadius: 20,
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              fontSize: 10, color: "#94a3b8",
            }}>#{tag}</span>
          ))}
        </div>

        <a
          href={c.website}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            marginTop: 12, padding: "8px 16px",
            background: `linear-gradient(135deg, ${color}30, ${color}20)`,
            border: `1px solid ${color}50`, borderRadius: 8,
            color: color, textDecoration: "none", fontSize: 12, fontWeight: 600,
            transition: "all 0.15s",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = `${color}40`)}
          onMouseLeave={e => (e.currentTarget.style.background = `linear-gradient(135deg, ${color}30, ${color}20)`)}
        >
          🌐 Visit {c.name}
        </a>
      </div>
    </div>
  );
}
