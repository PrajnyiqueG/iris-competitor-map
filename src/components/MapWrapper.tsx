
"use client";
import dynamic from "next/dynamic";
import { Competitor } from "@/data/competitors";

const CompetitorMap = dynamic(() => import("./CompetitorMap"), {
  ssr: false,
  loading: () => (
    <div style={{
      width: "100%", height: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "#0d1117", color: "#4f46e5", flexDirection: "column", gap: 16,
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: "50%",
        border: "3px solid #4f46e5",
        borderTopColor: "transparent",
        animation: "spin 0.8s linear infinite",
      }} />
      <style>{"@keyframes spin { to { transform: rotate(360deg); } }"}</style>
      <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Loading map...</p>
    </div>
  ),
});

export default CompetitorMap;
