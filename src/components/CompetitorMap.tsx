
"use client";
import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import { Competitor } from "@/data/competitors";
import { getCategoryColor } from "./CompetitorTooltip";
import CompetitorTooltip from "./CompetitorTooltip";

interface Props {
  competitors: Competitor[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export default function CompetitorMap({ competitors, selectedId, onSelect }: Props) {
  const mapRef = useRef<LeafletMap | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Record<string, any>>({});
  const [popupCoords, setPopupCoords] = useState<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState<Competitor | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const L = require("leaflet");

    const map = L.map(containerRef.current, {
      center: [25, 10],
      zoom: 2.5,
      zoomControl: false,
      attributionControl: false,
    });
    mapRef.current = map;

    // Dark tile layer
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap &copy; CARTO",
      subdomains: "abcd",
      maxZoom: 19,
    }).addTo(map);

    // Custom zoom control
    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Add attribution
    L.control.attribution({ position: "bottomleft" }).addTo(map);

    // Close popup on map click
    map.on("click", () => {
      setSelected(null);
      setPopupCoords(null);
      onSelect(null);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const L = require("leaflet");
    const map = mapRef.current;

    // Remove old markers
    Object.values(markersRef.current).forEach((m: any) => m.remove());
    markersRef.current = {};

    competitors.forEach((c) => {
      const color = getCategoryColor(c.category);
      const isSelected = c.id === selectedId;
      const size = isSelected ? 42 : 32;

      const icon = L.divIcon({
        className: "",
        html: `<div class="custom-marker" style="
          width: ${size}px; height: ${size}px;
          background: radial-gradient(circle at 30% 30%, ${color}dd, ${color}88);
          border: 2px solid ${isSelected ? "white" : color + "80"};
          box-shadow: 0 0 ${isSelected ? "30px" : "15px"} ${color}${isSelected ? "ff" : "80"};
          font-size: ${isSelected ? "13px" : "11px"};
        ">${c.name.charAt(0)}</div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([c.lat, c.lng], { icon, zIndexOffset: isSelected ? 1000 : 0 });
      marker.addTo(map);

      marker.on("click", (e: any) => {
        e.originalEvent.stopPropagation();
        const point = map.latLngToContainerPoint([c.lat, c.lng]);
        setPopupCoords({ x: point.x, y: point.y });
        setSelected(c);
        onSelect(c.id);
      });

      markersRef.current[c.id] = marker;
    });
  }, [competitors, selectedId]);

  const handleClose = () => {
    setSelected(null);
    setPopupCoords(null);
    onSelect(null);
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />

      {selected && popupCoords && (
        <div
          style={{
            position: "absolute",
            left: Math.min(popupCoords.x + 20, window.innerWidth - 420),
            top: Math.max(popupCoords.y - 200, 10),
            zIndex: 1000,
            pointerEvents: "all",
          }}
        >
          <CompetitorTooltip competitor={selected} onClose={handleClose} />
        </div>
      )}
    </div>
  );
}
