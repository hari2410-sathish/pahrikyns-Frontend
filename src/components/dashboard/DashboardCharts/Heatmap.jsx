// src/components/dashboard/DashboardCharts/Heatmap.jsx
import React from "react";
import { getHeatmapData } from "../../../utils/analyticsEngine";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

export default function Heatmap() {
  const cells = getHeatmapData();  // should return 28 or 35 values

  return (
    <div
      className="holo-card"
      style={{
        padding: "18px",
        borderRadius: "18px",
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <h3 style={{ color: "#fff", marginBottom: "10px" }}>Study Heatmap (4 weeks)</h3>

      <div style={{ display: "flex", gap: "12px" }}>
        {/* Days column */}
        <div
          style={{
            display: "grid",
            gridTemplateRows: `repeat(7, 20px)`,
            gap: "6px",
            paddingTop: "10px",
          }}
        >
          {DAYS.map((d) => (
            <span key={d} style={{ fontSize: "12px", color: "#9bb0ff" }}>
              {d}
            </span>
          ))}
        </div>

        {/* Heatmap grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(4, 20px)`,
            gridTemplateRows: `repeat(7, 20px)`,
            gap: "6px",
          }}
        >
          {cells.map((c) => (
            <div
              key={c.id}
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "4px",
                background: getColor(c.intensity),
                transition: "0.3s",
                boxShadow:
                  c.intensity > 2
                    ? "0 0 8px rgba(0,255,255,0.6)"
                    : "none",
              }}
              title={`Day ${c.id + 1} • Activity Level ${c.intensity}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function getColor(level) {
  const colors = {
    0: "rgba(255,255,255,0.05)",
    1: "#224bff80",
    2: "#2de0ff80",
    3: "#16ffb180",
    4: "#10ff90",
  };
  return colors[level] || colors[0];
}
