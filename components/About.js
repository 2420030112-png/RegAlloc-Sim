"use client";

import React from "react";

export default function About() {
  const points = [
    {
      title: "What is Register Allocation?",
      text: "It is the process of mapping a large number of temporary variables used in a program's source or intermediate representation onto the limited number of physical registers available in a target CPU."
    },
    {
      title: "Why Registers are Faster than RAM?",
      text: "CPU registers are built directly on-chip using high-speed SRAM, taking under 1 nanosecond (a single clock cycle) to access. Standard RAM takes 50-100 nanoseconds, representing a major bottleneck."
    },
    {
      title: "Compiler Optimization Power",
      text: "By keeping the most frequently used variables in registers throughout their active lifespans, the compiler minimizes slower read/write actions to memory, drastically accelerating program execution speed."
    },
    {
      title: "Impact on Energy & Efficiency",
      text: "Memory bus transactions consume significant power. Minimizing RAM access not only boosts performance but also reduces the energy footprint of running systems, which is crucial for modern computing."
    }
  ];

  return (
    <section id="about" className="section-padding" style={{ background: "white" }}>
      <div className="container">
        <div className="text-center mb-4">
          <h2 style={{ fontSize: "2.25rem", color: "var(--neutral-800)", marginBottom: "12px" }}>
            About Register Allocation
          </h2>
          <p style={{ maxWidth: "700px", margin: "0 auto", fontSize: "1.05rem" }}>
            Understand the critical role register allocation plays in bridge-building between high-level code and lightning-fast processor execution.
          </p>
        </div>

        {/* Informative Grid */}
        <div className="grid-2 mb-4">
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "16px" }}>
            {points.map((p, i) => (
              <div key={i} className="glass-panel" style={{ 
                padding: "20px", 
                borderLeft: "4px solid var(--primary)",
                background: "var(--background)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}>
                <h3 style={{ fontSize: "1.1rem", color: "var(--neutral-800)", marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ fontSize: "0.95rem", color: "var(--neutral-500)", margin: 0 }}>{p.text}</p>
              </div>
            ))}
          </div>

          {/* Animated Workflow Box */}
          <div className="glass-panel" style={{ 
            display: "flex", 
            flexDirection: "column", 
            justifyContent: "center", 
            alignItems: "center",
            padding: "32px",
            background: "linear-gradient(135deg, #ffffff 0%, #f0fdfa 100%)"
          }}>
            <h3 style={{ fontSize: "1.25rem", color: "var(--neutral-800)", marginBottom: "24px", textAlign: "center" }}>
              Compiler Execution Pipeline
            </h3>
            
            <div style={{ width: "100%", maxWidth: "340px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", position: "relative" }}>
              
              {/* Step 1 */}
              <div className="pipeline-step step-source">
                <div className="step-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", margin: 0 }}>Source Code</h4>
                  <span style={{ fontSize: "0.75rem", color: "var(--neutral-500)" }}>C / C++ / Rust / Java</span>
                </div>
              </div>

              {/* Arrow 1 */}
              <div className="pipeline-arrow">
                <div className="dot"></div>
              </div>

              {/* Step 2 */}
              <div className="pipeline-step step-ir">
                <div className="step-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="4" y1="9" x2="20" y2="9" />
                    <line x1="4" y1="15" x2="20" y2="15" />
                    <line x1="10" y1="3" x2="8" y2="21" />
                    <line x1="16" y1="3" x2="14" y2="21" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", margin: 0 }}>Intermediate Representation (IR)</h4>
                  <span style={{ fontSize: "0.75rem", color: "var(--neutral-500)" }}>Three-Address Code (TAC)</span>
                </div>
              </div>

              {/* Arrow 2 */}
              <div className="pipeline-arrow">
                <div className="dot" style={{ animationDelay: "1s" }}></div>
              </div>

              {/* Step 3 */}
              <div className="pipeline-step step-alloc active-pulse">
                <div className="step-icon" style={{ background: "var(--primary)", color: "white" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="9" />
                    <rect x="14" y="3" width="7" height="5" />
                    <rect x="14" y="12" width="7" height="9" />
                    <rect x="3" y="16" width="7" height="5" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", margin: 0, color: "var(--primary-dark)" }}>Register Allocation</h4>
                  <span style={{ fontSize: "0.75rem", color: "var(--primary)" }}>Variable Graph & Liveness</span>
                </div>
              </div>

              {/* Arrow 3 */}
              <div className="pipeline-arrow">
                <div className="dot" style={{ animationDelay: "2s" }}></div>
              </div>

              {/* Step 4 */}
              <div className="pipeline-step step-machine">
                <div className="step-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                    <line x1="6" y1="6" x2="6.01" y2="6" />
                    <line x1="6" y1="18" x2="6.01" y2="18" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", margin: 0 }}>Target Machine Code</h4>
                  <span style={{ fontSize: "0.75rem", color: "var(--neutral-500)" }}>x86 / ARM Assembly</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .pipeline-step {
          display: flex;
          align-items: center;
          gap: 16px;
          width: 100%;
          padding: 12px 16px;
          background: white;
          border: 1px solid var(--neutral-200);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 4px rgba(0,0,0,0.02);
          transition: all 0.3s ease;
        }

        .pipeline-step:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(0,0,0,0.05);
          border-color: var(--primary);
        }

        .active-pulse {
          border-color: var(--primary);
          box-shadow: 0 0 0 2px rgba(13, 148, 136, 0.1);
        }

        .step-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: var(--neutral-100);
          color: var(--neutral-500);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pipeline-arrow {
          width: 2px;
          height: 24px;
          background: var(--neutral-200);
          position: relative;
        }

        .pipeline-arrow .dot {
          position: absolute;
          width: 6px;
          height: 6px;
          background: var(--primary);
          border-radius: 50%;
          left: -2px;
          top: 0;
          animation: dotFlow 2s infinite linear;
        }

        @keyframes dotFlow {
          0% {
            top: 0;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            top: 24px;
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
