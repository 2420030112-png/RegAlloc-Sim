"use client";

import React from "react";

export default function Hero() {
  return (
    <section className="section-padding" style={{ position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #f0fdfa 0%, #eff6ff 100%)", borderBottom: "1px solid var(--neutral-200)" }}>
      <div className="container grid-2" style={{ alignItems: "center" }}>
        
        {/* Left Column: Headline and CTAs */}
        <div className="animate-fade-up">
          <span style={{ 
            display: "inline-block", 
            padding: "6px 12px", 
            background: "var(--primary-light)", 
            color: "var(--primary)", 
            fontSize: "0.85rem", 
            fontWeight: "700", 
            borderRadius: "100px", 
            marginBottom: "16px",
            border: "1px solid rgba(13, 148, 136, 0.2)"
          }}>
            COMPILER DESIGN INTERACTIVE TOOL
          </span>
          <h1 style={{ fontSize: "3rem", color: "var(--neutral-800)", marginBottom: "16px", lineHeight: "1.15" }}>
            Simple Register <br />
            <span style={{ color: "var(--primary)" }}>Allocation Simulator</span>
          </h1>
          <p style={{ fontSize: "1.15rem", marginBottom: "32px", maxWidth: "500px" }}>
            Visualizing Register Assignment, Register Usage, and Spilling in Compiler Design. Explore how code transforms into fast machine operations.
          </p>
          <div style={{ display: "flex", gap: "16px" }}>
            <a href="#simulator" className="btn btn-primary">
              Start Simulation
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a href="#about" className="btn btn-secondary">
              View Demo
            </a>
          </div>
        </div>

        {/* Right Column: Interactive CSS Animation of Registers and Memory */}
        <div style={{ 
          position: "relative", 
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center", 
          height: "400px"
        }}>
          {/* Main Visual Board */}
          <div className="glass-panel" style={{ 
            width: "100%", 
            maxWidth: "420px", 
            height: "360px", 
            display: "flex", 
            flexDirection: "column", 
            justifyContent: "space-between",
            position: "relative",
            padding: "20px"
          }}>
            {/* CPU Register File Container */}
            <div>
              <h3 style={{ fontSize: "0.95rem", color: "var(--neutral-500)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--success)" }}></span>
                CPU Registers
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
                {["R1", "R2", "R3", "R4"].map((reg, idx) => (
                  <div key={reg} className={`reg-box reg-${idx + 1}`} style={{
                    height: "70px",
                    border: "2px dashed var(--neutral-300)",
                    borderRadius: "8px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    position: "relative",
                    background: "rgba(255, 255, 255, 0.5)"
                  }}>
                    <span style={{ fontSize: "0.75rem", color: "var(--neutral-500)", fontWeight: "600", position: "absolute", top: "4px" }}>{reg}</span>
                    <div className={`token token-reg-${idx + 1}`} style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "6px",
                      background: "var(--primary)",
                      color: "white",
                      fontWeight: "700",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontSize: "0.9rem",
                      marginTop: "16px",
                      boxShadow: "0 4px 6px rgba(0,0,0,0.05)"
                    }}></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Spill Connector Line */}
            <div style={{ 
              height: "2px", 
              borderTop: "2px dashed var(--neutral-300)", 
              width: "100%", 
              position: "relative",
              margin: "15px 0"
            }}>
              <span style={{
                position: "absolute",
                top: "-10px",
                left: "50%",
                transform: "translateX(-50%)",
                background: "#f3f4f6",
                padding: "2px 8px",
                fontSize: "0.65rem",
                color: "var(--accent-spill)",
                fontWeight: "700",
                border: "1px solid var(--neutral-200)",
                borderRadius: "100px"
              }}>
                SPILLING / LOADING
              </span>
            </div>

            {/* RAM Memory Container */}
            <div>
              <h3 style={{ fontSize: "0.95rem", color: "var(--neutral-500)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--accent-spill)" }}></span>
                System RAM Memory
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
                {["M1", "M2", "M3", "M4"].map((mem, idx) => (
                  <div key={mem} style={{
                    height: "70px",
                    border: "2px solid var(--neutral-200)",
                    borderRadius: "8px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    position: "relative",
                    background: "rgba(255, 255, 255, 0.4)"
                  }}>
                    <span style={{ fontSize: "0.75rem", color: "var(--neutral-500)", fontWeight: "600", position: "absolute", top: "4px" }}>{mem}</span>
                    <div className={`token token-mem-${idx + 1}`} style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "6px",
                      background: "var(--accent-spill)",
                      color: "white",
                      fontWeight: "700",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontSize: "0.9rem",
                      marginTop: "16px",
                      boxShadow: "0 4px 6px rgba(0,0,0,0.05)"
                    }}></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Traveling animated nodes */}
            <div className="traveler traveler-1">A</div>
            <div className="traveler traveler-2">B</div>
            <div className="traveler traveler-3">C</div>
          </div>
        </div>

      </div>

      {/* Styled Animations for Hero Graphic */}
      <style jsx>{`
        /* Token dynamic values */
        .token-reg-1::after { content: 'X'; }
        .token-reg-2::after { content: 'Y'; }
        .token-reg-3::after { content: 'Z'; }
        .token-reg-4::after { content: ' '; }
        
        .token-mem-1::after { content: 'W'; }
        .token-mem-2::after { content: ' '; }
        .token-mem-3::after { content: ' '; }
        .token-mem-4::after { content: ' '; }

        /* Setup empty states */
        .token-reg-4 { display: none !important; }
        .token-mem-2 { display: none !important; }
        .token-mem-3 { display: none !important; }
        .token-mem-4 { display: none !important; }

        /* Traveler node styles and animations */
        .traveler {
          position: absolute;
          width: 32px;
          height: 32px;
          border-radius: 6px;
          color: white;
          font-weight: 700;
          display: flex;
          justifyContent: center;
          alignItems: center;
          font-size: 0.9rem;
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
          z-index: 10;
          pointer-events: none;
        }

        /* Traveler 1: Load B from memory M2 to register R2 */
        .traveler-1 {
          background: var(--primary);
          animation: travelerLoad 6s infinite ease-in-out;
        }

        /* Traveler 2: Spill A from register R1 to memory M1 */
        .traveler-2 {
          background: var(--accent-spill);
          animation: travelerSpill 6s infinite ease-in-out;
          animation-delay: 2s;
          opacity: 0;
        }

        /* Traveler 3: Assign C directly to Register R3 */
        .traveler-3 {
          background: var(--primary);
          animation: travelerAssign 6s infinite ease-in-out;
          animation-delay: 4s;
          opacity: 0;
        }

        @keyframes travelerLoad {
          0% {
            top: 280px; /* M2 position roughly */
            left: 130px;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          40%, 60% {
            top: 74px; /* R2 position roughly */
            left: 130px;
            opacity: 1;
            transform: scale(1.1);
          }
          90% {
            opacity: 1;
          }
          100% {
            top: 74px;
            left: 130px;
            opacity: 0;
          }
        }

        @keyframes travelerSpill {
          0% {
            top: 74px; /* R1 position */
            left: 36px;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          40%, 60% {
            top: 280px; /* M1 position */
            left: 36px;
            opacity: 1;
            background: var(--accent-spill);
          }
          90% {
            opacity: 1;
          }
          100% {
            top: 280px;
            left: 36px;
            opacity: 0;
          }
        }

        @keyframes travelerAssign {
          0% {
            top: 177px; /* Midair */
            left: 224px;
            opacity: 0;
            transform: scale(0.5);
          }
          10% {
            opacity: 1;
            transform: scale(1);
          }
          40%, 60% {
            top: 74px; /* R3 position */
            left: 224px;
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            top: 74px;
            left: 224px;
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
