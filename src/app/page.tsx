
"use client";
import { useState, useMemo } from "react";
import { COMPETITORS, CATEGORIES } from "@/data/competitors";
import Sidebar from "@/components/Sidebar";
import MapWrapper from "@/components/MapWrapper";

export default function Home() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    categories: [] as string[],
    search: "",
    stage: "",
  });

  const filtered = useMemo(() => {
    return COMPETITORS.filter(c => {
      if (filters.categories.length > 0 && !filters.categories.includes(c.category)) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (!c.name.toLowerCase().includes(q) &&
            !c.description.toLowerCase().includes(q) &&
            !c.hq.toLowerCase().includes(q) &&
            !c.tags.some(t => t.toLowerCase().includes(q))) return false;
      }
      if (filters.stage && c.stage !== filters.stage) return false;
      return true;
    });
  }, [filters]);

  return (
    <main style={{ width: "100vw", height: "100vh", overflow: "hidden", position: "relative", background: "#0d1117" }}>
      {/* Map */}
      <div style={{ position: "absolute", inset: 0, marginLeft: 300 }}>
        <MapWrapper
          competitors={filtered}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>

      {/* Sidebar */}
      <Sidebar
        competitors={filtered}
        allCompetitors={COMPETITORS}
        selectedId={selectedId}
        onSelect={setSelectedId}
        filters={filters}
        onFilterChange={setFilters}
      />

      {/* Top bar */}
      <div style={{
        position: "absolute", top: 0, left: 300, right: 0, height: 56, zIndex: 400,
        background: "linear-gradient(180deg, rgba(10,10,30,0.95) 0%, transparent 100%)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 24px", pointerEvents: "none",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
            AI Automation Competitor Map
          </h1>
          <span style={{
            padding: "2px 10px", borderRadius: 20,
            background: "rgba(79,70,229,0.2)", border: "1px solid rgba(79,70,229,0.4)",
            fontSize: 11, color: "#818cf8", fontWeight: 600,
          }}>2025</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, pointerEvents: "all" }}>
          <a
            href="https://getiris.ai"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "6px 14px",
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
              border: "none", borderRadius: 8,
              color: "white", fontSize: 12, fontWeight: 700,
              textDecoration: "none", cursor: "pointer",
              boxShadow: "0 4px 15px rgba(79,70,229,0.4)",
            }}
          >
            ⚡ Try IRIS
          </a>
        </div>
      </div>

      {/* Legend */}
      <div style={{
        position: "absolute", bottom: 32, right: 16, zIndex: 400,
        background: "rgba(10,10,30,0.9)", border: "1px solid rgba(79,70,229,0.2)",
        borderRadius: 12, padding: "12px 16px", backdropFilter: "blur(12px)",
        maxWidth: 220,
      }}>
        <p style={{ margin: "0 0 8px", fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Legend
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {[
            { color: "#10b981", label: "Workflow Automation" },
            { color: "#8b5cf6", label: "AI Agent Framework" },
            { color: "#ef4444", label: "RPA / Enterprise" },
            { color: "#3b82f6", label: "Enterprise AI" },
            { color: "#f59e0b", label: "Browser Automation" },
            { color: "#ec4899", label: "Computer Use" },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, flexShrink: 0 }} />
              <span style={{ fontSize: 11, color: "#94a3b8" }}>{label}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10, paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p style={{ margin: 0, fontSize: 10, color: "#475569" }}>
            Click markers to view details
          </p>
        </div>
      </div>
    </main>
  );
}
