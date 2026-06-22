"use client";

import React, { useState } from "react";

export default function Learning() {
  const [activeTab, setActiveTab] = useState(null);

  const concepts = [
    {
      id: "alloc",
      title: "Register Allocation",
      subtitle: "Managing hardware resources",
      summary: "The compiler maps an infinite set of temporary variables (virtual registers) in intermediate code to a small, finite set of physical CPU registers.",
      details: "During parsing and optimization, compilers generate intermediate code that assumes an unlimited supply of registers. However, physical hardware has only a few registers (e.g., 16 in x86-64, 32 in ARM). The allocator uses liveness analysis to calculate when each variable is born and when it dies (its active range), ensuring that variables with non-overlapping ranges share the same physical registers to maximize usage.",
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
      id: "spill",
      title: "Register Spilling",
      subtitle: "Handling register pressure",
      summary: "When the number of active variables at a program point exceeds available registers, some variables must be saved (spilled) to RAM memory.",
      details: "If all physical registers are occupied and a new variable needs to be loaded, the compiler must select a variable currently in a register and 'spill' it to a memory slot (on the stack frame). When that spilled variable is needed later, it is loaded back into a register, possibly forcing another variable to spill. Spilling adds LOAD and STORE assembly instructions, slowing down program execution.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
      )
    },
    {
      id: "opt",
      title: "Compiler Optimization",
      subtitle: "Maximizing performance",
      summary: "Good register allocation is one of the most effective optimizations, directly increasing instructions per cycle (IPC).",
      details: "Minimizing memory spills is a top priority for optimizing compilers. Advanced algorithms like Chaitin's Graph Coloring build an interference graph where nodes are variables and edges represent overlapping lifetimes. Coloring this graph with 'K' colors (registers) tells us if we can allocate without spilling. Linear Scan is a faster, simpler alternative used in JIT compilers.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      )
    }
  ];

  return (
    <section id="learning" className="section-padding" style={{ background: "white" }}>
      <div className="container">
        <div className="text-center mb-4">
          <h2 style={{ fontSize: "2.25rem", color: "var(--neutral-800)", marginBottom: "12px" }}>
            Core Compiler Concepts
          </h2>
          <p style={{ maxWidth: "700px", margin: "0 auto", fontSize: "1.05rem" }}>
            Click on any card to dive deeper into the theory and mechanics of register managers.
          </p>
        </div>

        {/* Animated Cards Grid */}
        <div className="grid-3 mb-3">
          {concepts.map((concept) => (
            <div 
              key={concept.id}
              onClick={() => setActiveTab(activeTab === concept.id ? null : concept.id)}
              className={`concept-card ${activeTab === concept.id ? "active" : ""}`}
              style={{
                background: "var(--background)",
                border: "1px solid " + (activeTab === concept.id ? "var(--primary)" : "var(--neutral-200)"),
                borderRadius: "16px",
                padding: "28px",
                cursor: "pointer",
                boxShadow: activeTab === concept.id ? "0 10px 30px rgba(13, 148, 136, 0.15)" : "0 4px 6px rgba(0,0,0,0.02)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden"
              }}
            >
              {/* Highlight ribbon */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "4px",
                height: "100%",
                background: activeTab === concept.id ? "var(--primary)" : "transparent",
                transition: "background-color 0.3s ease"
              }}></div>

              {/* Icon & Title */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
                <div style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: activeTab === concept.id ? "var(--primary)" : "var(--neutral-100)",
                  color: activeTab === concept.id ? "white" : "var(--neutral-500)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease"
                }}>
                  {concept.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: "1.15rem", color: "var(--neutral-800)", margin: 0 }}>{concept.title}</h3>
                  <span style={{ fontSize: "0.75rem", color: "var(--neutral-500)" }}>{concept.subtitle}</span>
                </div>
              </div>

              {/* Summary Text */}
              <p style={{ fontSize: "0.925rem", color: "var(--neutral-500)", marginBottom: "12px", flexGrow: 1, lineHeight: "1.5" }}>
                {concept.summary}
              </p>

              {/* Expanded details container */}
              <div style={{
                maxHeight: activeTab === concept.id ? "300px" : "0px",
                opacity: activeTab === concept.id ? 1 : 0,
                overflow: "hidden",
                transition: "all 0.4s ease",
                paddingTop: activeTab === concept.id ? "12px" : "0px",
                borderTop: activeTab === concept.id ? "1px solid var(--neutral-200)" : "none",
                fontSize: "0.875rem",
                color: "var(--neutral-800)",
                lineHeight: "1.6"
              }}>
                {concept.details}
              </div>

              {/* Action indicator */}
              <div style={{
                marginTop: "16px",
                fontSize: "0.75rem",
                fontWeight: "700",
                color: "var(--primary)",
                display: "flex",
                alignItems: "center",
                gap: "4px"
              }}>
                {activeTab === concept.id ? "Click to collapse" : "Click to read details"}
                <svg 
                  width="12" 
                  height="12" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="3"
                  style={{
                    transform: activeTab === concept.id ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease"
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>

            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .concept-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.04);
          border-color: var(--primary);
        }
      `}</style>
    </section>
  );
}
