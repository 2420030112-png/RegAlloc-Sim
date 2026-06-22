"use client";

import React, { useState, useEffect } from "react";

const stages = [
  {
    title: "Input Code",
    desc: "User inputs raw three-address code assembly or compiler intermediate representation.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    )
  },
  {
    title: "Variable Analyzer",
    desc: "Parses operands, variables, and constants. Computes exact liveness ranges & lifetimes.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    )
  },
  {
    title: "Register Allocation Engine",
    desc: "Executes state transitions, assigns active registers, and requests spills when capacity is exceeded.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    )
  },
  {
    title: "Spill Manager",
    desc: "Runs optimal furthest-next-use heuristic to determine the best variable register to evict.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2.5 12h19M12 2.5v19" />
      </svg>
    )
  },
  {
    title: "Memory Manager",
    desc: "Allocates M1-M4 virtual slots in RAM, storing variable state data and retrieving spilled records.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="15" y1="3" x2="15" y2="21" />
      </svg>
    )
  },
  {
    title: "Visualization Module",
    desc: "Converts simulation state transitions into responsive CSS animations and active visual boards.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  },
  {
    title: "Final Report",
    desc: "Compiles register allocation tables, memory spill tables, execution logs, and export sheets.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    )
  }
];

export default function Architecture() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-cycles through architecture stages to showcase active pipelines
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="architecture" className="section-padding" style={{ background: "linear-gradient(135deg, #eff6ff 0%, #f0fdfa 100%)", borderTop: "1px solid var(--neutral-200)", borderBottom: "1px solid var(--neutral-200)" }}>
      <div className="container">
        <div className="text-center mb-4">
          <h2 style={{ fontSize: "2.25rem", color: "var(--neutral-800)", marginBottom: "12px" }}>
            Simulator Architecture
          </h2>
          <p style={{ maxWidth: "700px", margin: "0 auto", fontSize: "1.05rem" }}>
            Click on any phase to see details or watch the simulator pipeline execute data flows in sequence.
          </p>
        </div>

        {/* Dynamic Flowchart Grid */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }}>
          
          {/* Timeline Nodes */}
          <div style={{ 
            display: "flex", 
            flexWrap: "wrap", 
            gap: "12px", 
            justifyContent: "center", 
            alignItems: "center",
            width: "100%",
            maxWidth: "1000px"
          }}>
            {stages.map((stage, idx) => (
              <React.Fragment key={idx}>
                {/* Node Box */}
                <div 
                  onClick={() => setActiveIndex(idx)}
                  className={`arch-node ${idx === activeIndex ? "active" : ""}`}
                  style={{
                    padding: "16px 20px",
                    background: idx === activeIndex ? "var(--primary)" : "white",
                    color: idx === activeIndex ? "white" : "var(--neutral-800)",
                    border: "1px solid " + (idx === activeIndex ? "var(--primary)" : "var(--neutral-200)"),
                    borderRadius: "12px",
                    boxShadow: idx === activeIndex ? "0 8px 20px rgba(13, 148, 136, 0.25)" : "0 4px 6px rgba(0,0,0,0.02)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    userSelect: "none"
                  }}
                >
                  <span className="arch-icon" style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: idx === activeIndex ? 1 : 0.6
                  }}>{stage.icon}</span>
                  {stage.title}
                </div>

                {/* Connector Arrow (Skip for last node) */}
                {idx < stages.length - 1 && (
                  <div className={`arch-connector ${idx === activeIndex ? "active" : ""}`} style={{
                    color: idx === activeIndex ? "var(--primary)" : "var(--neutral-300)",
                    display: "flex",
                    alignItems: "center",
                    transition: "all 0.3s ease"
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: "rotate(0deg)" }}>
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Node Active Stage Info Panel */}
          <div className="glass-panel" style={{
            width: "100%",
            maxWidth: "600px",
            padding: "24px",
            background: "white",
            textAlign: "center",
            marginTop: "16px",
            border: "2px solid var(--primary-light)"
          }}>
            <span style={{ 
              fontSize: "0.75rem", 
              fontWeight: "700", 
              color: "var(--primary)", 
              textTransform: "uppercase", 
              letterSpacing: "0.05em",
              display: "inline-block",
              marginBottom: "8px"
            }}>
              Active Stage {activeIndex + 1} of {stages.length}
            </span>
            <h3 style={{ fontSize: "1.3rem", color: "var(--neutral-800)", marginBottom: "8px" }}>
              {stages[activeIndex].title}
            </h3>
            <p style={{ fontSize: "0.95rem", color: "var(--neutral-500)", margin: 0 }}>
              {stages[activeIndex].desc}
            </p>
          </div>

        </div>
      </div>

      <style jsx>{`
        .arch-node:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(0,0,0,0.06);
          border-color: var(--primary);
        }

        .arch-connector.active {
          transform: scale(1.15);
          animation: arrowPulse 1.5s infinite;
        }

        @keyframes arrowPulse {
          0% { opacity: 0.5; }
          50% { opacity: 1; }
          100% { opacity: 0.5; }
        }

        @media (max-width: 900px) {
          .arch-connector {
            transform: rotate(90deg) !important;
            margin: 4px 0;
          }
        }
      `}</style>
    </section>
  );
}
