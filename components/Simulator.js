"use client";

import React, { useState, useEffect, useRef } from "react";
import { parseInstructions, simulateAllocation } from "../utils/allocatorEngine";

const DEFAULT_CODE = "A = B + C\nD = A + E\nF = D + G\n// Try creating a spill with more instructions:\nH = F * A\nI = H - D\nJ = I + G";

export default function Simulator() {
  // Input states
  const [code, setCode] = useState(DEFAULT_CODE);
  const [numRegisters, setNumRegisters] = useState(2);

  // Simulation results
  const [instructions, setInstructions] = useState(() => parseInstructions(DEFAULT_CODE));
  const [simResults, setSimResults] = useState(() => simulateAllocation(parseInstructions(DEFAULT_CODE), 2));
  
  // Playback control states
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const logContainerRef = useRef(null);

  const handleRunSimulation = () => {
    setIsPlaying(false);
    const parsedInsts = parseInstructions(code);
    setInstructions(parsedInsts);

    if (parsedInsts.length === 0) {
      alert("Please enter some valid intermediate representation code.");
      return;
    }

    const results = simulateAllocation(parsedInsts, numRegisters);
    setSimResults(results);
    setCurrentStepIdx(0);
  };

  // Auto-scroll timeline logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [currentStepIdx]);

  // Auto-play steps timer
  useEffect(() => {
    let interval = null;
    if (isPlaying && simResults) {
      interval = setInterval(() => {
        setCurrentStepIdx((prev) => {
          if (prev >= simResults.steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, simResults]);

  const handleStepNext = () => {
    if (!simResults) return;
    setIsPlaying(false);
    if (currentStepIdx < simResults.steps.length - 1) {
      setCurrentStepIdx((prev) => prev + 1);
    }
  };

  const handleStepPrev = () => {
    if (!simResults) return;
    setIsPlaying(false);
    if (currentStepIdx > 0) {
      setCurrentStepIdx((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIdx(0);
  };

  const togglePlay = () => {
    if (!simResults) return;
    if (currentStepIdx >= simResults.steps.length - 1) {
      setCurrentStepIdx(0);
    }
    setIsPlaying(!isPlaying);
  };

  // Get active state attributes based on current step index
  const activeStep = simResults ? simResults.steps[currentStepIdx] : null;
  const activeRegisters = activeStep ? activeStep.registers : Array(numRegisters).fill(null);
  const activeMemory = activeStep ? activeStep.memory : {};
  const activeSpillCount = activeStep ? activeStep.spillCount : 0;
  const highlighted = activeStep ? activeStep.highlightedElements : {};

  // Metrics calculations
  const totalRegs = numRegisters;
  const usedRegs = activeRegisters.filter(r => r !== null).length;
  const freeRegs = totalRegs - usedRegs;
  
  // Custom efficiency formula for students: 
  // starts at 100%, drops based on spilled operations relative to instructions executed
  const activeInstructionNum = activeStep ? activeStep.instructionIndex + 1 : 0;
  const totalStepsSoFar = currentStepIdx + 1;
  const rawEfficiency = 100 - (activeSpillCount * 25 / Math.max(1, activeInstructionNum));
  const efficiency = Math.max(20, Math.min(100, Math.round(rawEfficiency)));

  // Generate downloadable CSV data of the final allocation
  const handleExportCSV = () => {
    if (!simResults) return;
    
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Type,Register/Location,Variable\r\n";
    
    // Registers mapping
    activeRegisters.forEach((v, idx) => {
      csvContent += `Register,R${idx + 1},${v || "Free"}\r\n`;
    });
    
    // Memory mapping
    Object.entries(activeMemory).forEach(([v, loc]) => {
      csvContent += `Memory,${loc},${v}\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "register_allocation_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF Export trigger (opens browser print or provides printable view alert)
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <section id="simulator" className="section-padding" style={{ background: "var(--background)", borderBottom: "1px solid var(--neutral-200)" }}>
      <div className="container">
        <div className="text-center mb-4">
          <h2 style={{ fontSize: "2.25rem", color: "var(--neutral-800)", marginBottom: "12px" }}>
            Interactive Simulator
          </h2>
          <p style={{ maxWidth: "700px", margin: "0 auto", fontSize: "1.05rem" }}>
            Design your code, select the register size, and execute step-by-step to visualize CPU storage versus RAM spilling.
          </p>
        </div>

        {/* Dashboard Metrics Bar */}
        <div className="grid-3 mb-3 text-center" style={{ gridTemplateColumns: "repeat(5, 1fr)" }}>
          {[
            { title: "Total Registers", val: totalRegs, color: "var(--secondary)" },
            { title: "Used Registers", val: usedRegs, color: "var(--primary)" },
            { title: "Free Registers", val: freeRegs, color: "var(--success)" },
            { title: "Spill Operations", val: activeSpillCount, color: "var(--accent-spill)" },
            { title: "Allocation Efficiency", val: `${efficiency}%`, color: "var(--primary)" }
          ].map((card, i) => (
            <div key={i} className="glass-panel" style={{ padding: "16px", borderRadius: "10px", background: "white" }}>
              <div style={{ fontSize: "0.8rem", color: "var(--neutral-500)", fontWeight: "600", textTransform: "uppercase", marginBottom: "4px" }}>
                {card.title}
              </div>
              <div style={{ fontSize: "1.5rem", fontWeight: "800", color: card.color }}>
                {card.val}
              </div>
            </div>
          ))}
        </div>

        {/* Simulator Grid */}
        <div className="grid-2 mb-3" style={{ gridTemplateColumns: "1fr 1.3fr", gap: "24px" }}>
          
          {/* Left Panel: Input & Control Console */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            
            {/* Input Form */}
            <div className="glass-panel" style={{ background: "white" }}>
              <h3 style={{ fontSize: "1.15rem", color: "var(--neutral-800)", marginBottom: "16px" }}>Simulation Input</h3>
              
              <div className="mb-2">
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "var(--neutral-500)", marginBottom: "6px" }}>
                  Intermediate Code (Three-Address Code)
                </label>
                <textarea 
                  value={code} 
                  onChange={(e) => setCode(e.target.value)}
                  style={{
                    width: "100%",
                    height: "160px",
                    padding: "12px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.85rem",
                    border: "1px solid var(--neutral-300)",
                    borderRadius: "8px",
                    resize: "none",
                    outline: "none"
                  }}
                />
              </div>

              <div className="mb-3">
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "var(--neutral-500)", marginBottom: "6px" }}>
                  Available CPU Registers (1 to 8)
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <input 
                    type="range" 
                    min="1" 
                    max="8" 
                    value={numRegisters} 
                    onChange={(e) => setNumRegisters(parseInt(e.target.value))}
                    style={{ flex: 1, accentColor: "var(--primary)" }}
                  />
                  <span style={{ 
                    fontSize: "1.1rem", 
                    fontWeight: "800", 
                    color: "var(--primary)",
                    padding: "4px 12px",
                    background: "var(--primary-light)",
                    borderRadius: "6px"
                  }}>{numRegisters} Registers</span>
                </div>
              </div>

              <button 
                onClick={handleRunSimulation} 
                className="btn btn-primary" 
                style={{ width: "100%" }}
              >
                Run Allocation Engine
              </button>
            </div>

            {/* Step-by-Step Controller */}
            <div className="glass-panel" style={{ background: "white", padding: "16px" }}>
              <h3 style={{ fontSize: "0.95rem", color: "var(--neutral-500)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>
                Simulation Controls
              </h3>
              <div style={{ display: "flex", gap: "8px", justifyContent: "space-between" }}>
                <button onClick={handleReset} className="btn btn-secondary btn-sm" title="Reset to start">
                  Reset
                </button>
                <button onClick={handleStepPrev} className="btn btn-secondary btn-sm" disabled={currentStepIdx === 0}>
                  Prev Step
                </button>
                <button onClick={togglePlay} className={`btn btn-sm ${isPlaying ? "btn-secondary" : "btn-accent"}`}>
                  {isPlaying ? "Pause ⏸" : "Auto Play ▶"}
                </button>
                <button onClick={handleStepNext} className="btn btn-secondary btn-sm" disabled={!simResults || currentStepIdx >= simResults.steps.length - 1}>
                  Next Step
                </button>
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--neutral-500)", textAlign: "center", marginTop: "12px", fontWeight: "500" }}>
                Step {currentStepIdx + 1} of {simResults ? simResults.steps.length : 1}
              </div>
            </div>

          </div>

          {/* Right Panel: Visualization Engine Board */}
          <div className="glass-panel" style={{ display: "flex", flexDirection: "column", gap: "24px", background: "white" }}>
            <h3 style={{ fontSize: "1.15rem", color: "var(--neutral-800)" }}>Visualization Panel</h3>
            
            {/* Visualizer Area */}
            <div style={{ 
              border: "1px solid var(--neutral-200)", 
              borderRadius: "10px", 
              padding: "16px",
              background: "var(--background)",
              flexGrow: 1,
              display: "flex",
              flexDirection: "column",
              gap: "20px"
            }}>
              
              {/* Active Statement Overlay */}
              <div style={{ 
                background: "white", 
                border: "1px solid var(--neutral-200)", 
                borderRadius: "8px", 
                padding: "10px 14px", 
                display: "flex", 
                justifyContent: "space-between",
                alignItems: "center"
              }}>
                <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "var(--neutral-500)", textTransform: "uppercase" }}>Current IR Line:</span>
                <span style={{ fontFamily: "var(--font-mono)", fontWeight: "800", color: "var(--primary-dark)", fontSize: "1rem" }}>
                  {activeStep && activeStep.instructionIndex >= 0 && instructions[activeStep.instructionIndex] 
                    ? instructions[activeStep.instructionIndex].originalText 
                    : "Idle"}
                </span>
              </div>

              {/* Physical Register Bank */}
              <div>
                <h4 style={{ fontSize: "0.85rem", color: "var(--neutral-500)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "8px" }}>
                  CPU Registers (R1 - R{numRegisters})
                </h4>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))", gap: "10px" }}>
                  {activeRegisters.map((regVar, rIdx) => {
                    const isTarget = highlighted.regIndex === rIdx && highlighted.varName === regVar;
                    const isSpilled = highlighted.regIndex === rIdx && highlighted.memLoc;
                    
                    let bg = "rgba(255,255,255,0.7)";
                    let border = "1px solid var(--neutral-300)";
                    
                    if (isTarget) {
                      bg = "var(--success-light)";
                      border = "2px solid var(--success)";
                    } else if (isSpilled) {
                      bg = "var(--accent-spill-light)";
                      border = "2px solid var(--accent-spill)";
                    }

                    return (
                      <div key={rIdx} style={{
                        height: "75px",
                        background: bg,
                        border: border,
                        borderRadius: "8px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        transition: "all 0.3s ease",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
                      }}>
                        <span style={{ fontSize: "0.7rem", color: "var(--neutral-500)", fontWeight: "600", position: "absolute", top: "4px" }}>
                          R{rIdx + 1}
                        </span>
                        {regVar ? (
                          <span className={`var-chip animate-fade-in ${isSpilled ? "spilled" : ""}`} style={{ marginTop: "14px" }}>
                            {regVar}
                          </span>
                        ) : (
                          <span style={{ fontSize: "0.75rem", color: "var(--neutral-300)", marginTop: "14px", fontWeight: "600" }}>Free</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Memory Spill Panel */}
              <div>
                <h4 style={{ fontSize: "0.85rem", color: "var(--neutral-500)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "8px", display: "flex", justifyContent: "space-between" }}>
                  <span>Spill Memory Bank</span>
                  {Object.keys(activeMemory).length > 0 && <span style={{ fontSize: "0.75rem", color: "var(--accent-spill)", fontWeight: "700" }}>ACTIVE SPILLS</span>}
                </h4>
                {Object.keys(activeMemory).length === 0 ? (
                  <div style={{ padding: "16px", background: "rgba(255,255,255,0.4)", border: "1px dashed var(--neutral-300)", borderRadius: "8px", textAlign: "center", fontSize: "0.85rem", color: "var(--neutral-500)" }}>
                    No spills active. Memory is idle.
                  </div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: "10px" }}>
                    {Object.entries(activeMemory).map(([v, loc]) => {
                      const isSpillDestination = highlighted.memLoc === loc;
                      return (
                        <div key={loc} style={{
                          height: "65px",
                          background: "white",
                          border: isSpillDestination ? "2px solid var(--accent-spill)" : "1px solid var(--neutral-200)",
                          borderRadius: "8px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
                          animation: isSpillDestination ? "spillPulse 1.2s infinite" : "none"
                        }}>
                          <span style={{ fontSize: "0.7rem", color: "var(--neutral-500)", fontWeight: "600", position: "absolute", top: "4px" }}>
                            {loc}
                          </span>
                          <span className="var-chip spilled" style={{ marginTop: "12px", fontSize: "0.8rem" }}>
                            {v}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* Step Timeline Log & Mapping Grid */}
        <div className="grid-2 mb-3" style={{ gridTemplateColumns: "1.3fr 1fr", gap: "24px" }}>
          
          {/* Step Log Console */}
          <div className="glass-panel" style={{ background: "white", display: "flex", flexDirection: "column", height: "320px" }}>
            <h3 style={{ fontSize: "1.15rem", color: "var(--neutral-800)", marginBottom: "12px" }}>Step-by-Step Execution Log</h3>
            <div 
              ref={logContainerRef}
              style={{ 
                flexGrow: 1, 
                border: "1px solid var(--neutral-200)", 
                borderRadius: "8px", 
                padding: "12px", 
                overflowY: "auto", 
                background: "#0f172a", 
                color: "#38bdf8",
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
                lineHeight: "1.5"
              }}
            >
              {simResults && simResults.steps.slice(0, currentStepIdx + 1).map((step, idx) => (
                <div key={idx} style={{ 
                  marginBottom: "8px", 
                  color: step.type === "spill" ? "#f59e0b" : step.type === "free" ? "#10b981" : step.type === "info" ? "#94a3b8" : "#38bdf8",
                  borderLeft: "2px solid " + (step.type === "spill" ? "#f59e0b" : step.type === "free" ? "#10b981" : step.type === "info" ? "#475569" : "#0d9488"),
                  paddingLeft: "8px"
                }}>
                  <span style={{ color: "#475569", marginRight: "6px" }}>[{idx + 1}]</span>
                  {step.log}
                </div>
              ))}
            </div>
          </div>

          {/* Memory Mapping Panel */}
          <div className="glass-panel" style={{ background: "white", height: "320px", display: "flex", flexDirection: "column" }}>
            <h3 style={{ fontSize: "1.15rem", color: "var(--neutral-800)", marginBottom: "12px" }}>Memory Mapping Panel</h3>
            <div style={{ flexGrow: 1, overflowY: "auto", border: "1px solid var(--neutral-200)", borderRadius: "8px" }}>
              <table className="custom-table" style={{ marginTop: 0 }}>
                <thead>
                  <tr>
                    <th style={{ padding: "8px 12px" }}>Memory Location</th>
                    <th style={{ padding: "8px 12px" }}>Variable In Scope</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(activeMemory).length === 0 ? (
                    <tr>
                      <td colSpan="2" style={{ textAlign: "center", color: "var(--neutral-500)", padding: "16px" }}>
                        Memory mapping is empty. Run allocation to populate.
                      </td>
                    </tr>
                  ) : (
                    Object.entries(activeMemory).map(([v, loc]) => (
                      <tr key={loc}>
                        <td style={{ fontWeight: "700", fontFamily: "var(--font-mono)", padding: "8px 12px" }}>{loc}</td>
                        <td style={{ padding: "8px 12px" }}>
                          <span className="var-chip spilled">{v}</span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Final Allocation Report & Export */}
        {simResults && currentStepIdx === simResults.steps.length - 1 && (
          <div className="glass-panel animate-fade-in" style={{ background: "white", border: "2px solid var(--primary)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", marginBottom: "16px" }}>
              <div>
                <h3 style={{ fontSize: "1.25rem", color: "var(--neutral-800)" }}>Final Allocation Report</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--neutral-500)", margin: 0 }}>Simulation ran successfully. Registers assigned and spills locked in memory.</p>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={handleExportCSV} className="btn btn-secondary btn-sm" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                  Export CSV
                </button>
                <button onClick={handleExportPDF} className="btn btn-secondary btn-sm" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 6 2 18 2 18 9" />
                    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                    <rect x="6" y="14" width="12" height="8" />
                  </svg>
                  Print Report (PDF)
                </button>
              </div>
            </div>

            <div className="grid-2" style={{ gap: "24px" }}>
              {/* Register Allocation Table */}
              <div>
                <h4 style={{ fontSize: "0.9rem", color: "var(--neutral-800)", marginBottom: "8px", fontWeight: "700" }}>Register Allocation Table</h4>
                <table className="custom-table" style={{ marginTop: 0 }}>
                  <thead>
                    <tr>
                      <th>Register</th>
                      <th>Variable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeRegisters.map((regVar, rIdx) => (
                      <tr key={rIdx}>
                        <td style={{ fontWeight: "700" }}>R{rIdx + 1}</td>
                        <td>
                          {regVar ? <span className="var-chip">{regVar}</span> : <span style={{ color: "var(--neutral-300)" }}>Free</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Memory Mapping Table */}
              <div>
                <h4 style={{ fontSize: "0.9rem", color: "var(--neutral-800)", marginBottom: "8px", fontWeight: "700" }}>Memory Mapping Table</h4>
                <table className="custom-table" style={{ marginTop: 0 }}>
                  <thead>
                    <tr>
                      <th>Location</th>
                      <th>Variable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(activeMemory).length === 0 ? (
                      <tr>
                        <td colSpan="2" style={{ textAlign: "center", color: "var(--neutral-300)" }}>No spills occurred.</td>
                      </tr>
                    ) : (
                      Object.entries(activeMemory).map(([v, loc]) => (
                        <tr key={loc}>
                          <td style={{ fontWeight: "700" }}>{loc}</td>
                          <td>
                            <span className="var-chip spilled">{v}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
