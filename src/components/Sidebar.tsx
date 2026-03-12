
"use client";
import { useState } from "react";
import { Competitor, CATEGORIES } from "@/data/competitors";
import { getCategoryColor } from "./CompetitorTooltip";

interface Props {
  competitors: Competitor[];
  allCompetitors: Competitor[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  filters: {
    categories: string[];
    search: string;
    stage: string;
  };
  onFilterChange: (filters: { categories: string[]; search: string; stage: string }) => void;
}

export default function Sidebar({ competitors, allCompetitors, selectedId, onSelect, filters, onFilterChange }: Props) {
  const [collapsed, setCollapsed] = useState(false);

  const toggleCategory = (cat: string) => {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat];
    onFilterChange({ ...filters, categories: next });
  };

  const clearFilters = () => onFilterChange({ categories: [], search: "", stage: "" });

  if (collapsed) {
    return (
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: 48, zIndex: 500,
        background: "rgba(10,10,30,0.95)", borderRight: "1px solid rgba(79,70,229,0.2)",
        display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 16, gap: 12,
      }}>
        <button onClick={() => setCollapsed(false)} style={{
          background: "none", border: "none", color: "#4f46e5", cursor: "pointer", fontSize: 18,
        }}>→</button>
      </div>
    );
  }

  return (
    <div style={{
      position: "absolute", left: 0, top: 0, bottom: 0, width: 300, zIndex: 500,
      background: "rgba(10,10,30,0.97)", borderRight: "1px solid rgba(79,70,229,0.2)",
      display: "flex", flexDirection: "column", overflow: "hidden",
      backdropFilter: "blur(20px)",
    }}>
      {/* Header */}
      <div style={{ padding: "20px 20px 12px", borderBottom: "1px solid rgba(79,70,229,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, fontWeight: 800, color: "white",
              }}>I</div>
              <span style={{ fontSize: 16, fontWeight: 800, color: "#f1f5f9" }}>IRIS</span>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: 11, color: "#64748b" }}>Competitor Intelligence</p>
          </div>
          <button onClick={() => setCollapsed(true)} style={{
            background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 16,
          }}>←</button>
        </div>

        {/* Search */}
        <div style={{ marginTop: 12, position: "relative" }}>
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: "#64748b" }}>🔍</span>
          <input
            type="text"
            placeholder="Search companies..."
            value={filters.search}
            onChange={e => onFilterChange({ ...filters, search: e.target.value })}
            style={{
              width: "100%", padding: "8px 8px 8px 32px",
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8, color: "#e2e8f0", fontSize: 13, outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>
      </div>

      {/* Stats */}
      <div style={{ padding: "10px 20px", borderBottom: "1px solid rgba(79,70,229,0.1)" }}>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#4f46e5" }}>{allCompetitors.length}</div>
            <div style={{ fontSize: 10, color: "#64748b" }}>Total</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#10b981" }}>{competitors.length}</div>
            <div style={{ fontSize: 10, color: "#64748b" }}>Shown</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#f59e0b" }}>{CATEGORIES.length}</div>
            <div style={{ fontSize: 10, color: "#64748b" }}>Categories</div>
          </div>
          {(filters.categories.length > 0 || filters.search || filters.stage) && (
            <button onClick={clearFilters} style={{
              marginLeft: "auto", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: 6, color: "#ef4444", fontSize: 11, cursor: "pointer", padding: "4px 8px",
            }}>Clear</button>
          )}
        </div>
      </div>

      {/* Category filters */}
      <div style={{ padding: "12px 20px 8px", borderBottom: "1px solid rgba(79,70,229,0.1)" }}>
        <p style={{ margin: "0 0 8px", fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em" }}>Categories</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {CATEGORIES.map(cat => {
            const color = getCategoryColor(cat);
            const active = filters.categories.includes(cat);
            const count = allCompetitors.filter(c => c.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "5px 8px", borderRadius: 6, cursor: "pointer", textAlign: "left",
                  background: active ? `${color}20` : "transparent",
                  border: active ? `1px solid ${color}50` : "1px solid transparent",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
                  <span style={{ fontSize: 11, color: active ? "#f1f5f9" : "#94a3b8" }}>{cat}</span>
                </div>
                <span style={{ fontSize: 10, color: active ? color : "#475569", fontWeight: 600 }}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Company list */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 12px" }}>
        <p style={{ margin: "4px 8px 8px", fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em" }}>Companies</p>
        {competitors.map(c => {
          const color = getCategoryColor(c.category);
          const isSelected = c.id === selectedId;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(isSelected ? null : c.id)}
              style={{
                display: "flex", alignItems: "center", gap: 10, width: "100%",
                padding: "8px 10px", borderRadius: 8, cursor: "pointer", textAlign: "left",
                background: isSelected ? `${color}20` : "transparent",
                border: isSelected ? `1px solid ${color}50` : "1px solid transparent",
                marginBottom: 2, transition: "all 0.15s",
              }}
              onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
              onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 7, flexShrink: 0,
                background: `${color}30`, border: `1px solid ${color}50`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700, color,
              }}>{c.name.charAt(0)}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: isSelected ? "#f1f5f9" : "#cbd5e1", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                <div style={{ fontSize: 10, color: "#64748b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.hq}</div>
              </div>
              <div style={{ fontSize: 10, color: "#475569", flexShrink: 0 }}>{c.stage.split(" ")[0]}</div>
            </button>
          );
        })}
        {competitors.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "#475569", fontSize: 13 }}>
            No companies match your filters.
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ padding: "10px 20px", borderTop: "1px solid rgba(79,70,229,0.1)" }}>
        <p style={{ margin: 0, fontSize: 10, color: "#475569", textAlign: "center" }}>
          Data sourced from public records · Updated 2025
        </p>
        <p style={{ margin: "4px 0 0", fontSize: 10, color: "#4f46e5", textAlign: "center", fontWeight: 600 }}>
          IRIS — AI Labor Automation Platform
        </p>
      </div>
    </div>
  );
}
