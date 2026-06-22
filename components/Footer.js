"use client";

import React from "react";

export default function Footer() {
  return (
    <footer style={{ 
      background: "var(--neutral-800)", 
      color: "var(--neutral-300)", 
      padding: "40px 0", 
      borderTop: "1px solid var(--neutral-700)",
      marginTop: "auto"
    }}>
      <div className="container" style={{ 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        gap: "16px",
        textAlign: "center"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "white", fontWeight: "700" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="9" y1="3" x2="9" y2="21" />
            <line x1="15" y1="3" x2="15" y2="21" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="3" y1="15" x2="21" y2="15" />
          </svg>
          RegAlloc Sim
        </div>
        <p style={{ color: "var(--neutral-500)", fontSize: "0.85rem", maxWidth: "600px" }}>
          An educational compiler design visualizer. Built with Next.js and Vanilla CSS for compiler construction classes. Fully supports live register visualization, variable range liveness tracking, and оптимальное spill-coloring.
        </p>
        <div style={{ fontSize: "0.8rem", color: "var(--neutral-500)", marginTop: "8px" }}>
          © {new Date().getFullYear()} Simple Register Allocation Simulator. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
