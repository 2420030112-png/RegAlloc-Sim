"use client";

import React from "react";

export default function Features() {
  const featureList = [
    {
      title: "Register Assignment",
      desc: "Simulates actual target architecture register files. See variables dynamically mapped and assigned to registers (R1 - R8).",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="9" />
          <rect x="14" y="3" width="7" height="5" />
          <rect x="14" y="12" width="7" height="9" />
          <rect x="3" y="16" width="7" height="5" />
        </svg>
      )
    },
    {
      title: "Register Tracking & Liveness",
      desc: "Computes live intervals of variables in real-time, displaying their birth and death points so you see exactly when registers can be freed.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      )
    },
    {
      title: "Spill Management",
      desc: "Uses the 'furthest-next-use' optimal replacement strategy. Watch variables swap out to system memory when CPU register capacity is hit.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 2.126a1.996 1.996 0 0 1 2.828 0l2.046 2.046a1.996 1.996 0 0 1 0 2.828l-10.455 10.455a4 4 0 0 1-1.636 1.011l-3.693.923a1 1 0 0 1-1.213-1.213l.923-3.693a4 4 0 0 1 1.011-1.636L17 2.126z" />
          <path d="M11 18H3a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8" />
        </svg>
      )
    },
    {
      title: "Memory Mapping Panel",
      desc: "A dedicated memory visualizer that updates dynamically, listing the memory location (e.g., M1, M2) for every spilled variable.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2" ry="2" />
          <line x1="9" y1="2" x2="9" y2="22" />
          <line x1="15" y1="2" x2="15" y2="22" />
          <line x1="2" y1="9" x2="22" y2="9" />
          <line x1="2" y1="15" x2="22" y2="15" />
        </svg>
      )
    },
    {
      title: "Interactive Visualization",
      desc: "Drag-and-drop style transition animations display variables flying out of register cards and fading into memory cards.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      )
    },
    {
      title: "Educational Learning Tool",
      desc: "Perfect for compiler design students. Auto-scroll timeline logs details of every allocate, load, free, and spill action taken.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      )
    }
  ];

  return (
    <section id="features" className="section-padding" style={{ background: "white" }}>
      <div className="container">
        <div className="text-center mb-4">
          <h2 style={{ fontSize: "2.25rem", color: "var(--neutral-800)", marginBottom: "12px" }}>
            Powerful Simulation Features
          </h2>
          <p style={{ maxWidth: "700px", margin: "0 auto", fontSize: "1.05rem" }}>
            Explore the features that make our register allocator simulator the ultimate learning tool for compiler developers.
          </p>
        </div>

        <div className="grid-3">
          {featureList.map((f, i) => (
            <div key={i} className="glass-panel feature-card" style={{ 
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "default"
            }}>
              <div className="feature-icon" style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "var(--primary-light)",
                color: "var(--primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px",
                border: "1px solid rgba(13, 148, 136, 0.15)"
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: "1.2rem", color: "var(--neutral-800)", marginBottom: "10px" }}>{f.title}</h3>
              <p style={{ fontSize: "0.95rem", color: "var(--neutral-500)", margin: 0, lineHeight: "1.5" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 24px rgba(13, 148, 136, 0.08);
          border-color: var(--primary);
        }
      `}</style>
    </section>
  );
}
