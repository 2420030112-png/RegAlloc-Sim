"use client";

import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Simulator from "../components/Simulator";
import Learning from "../components/Learning";
import Features from "../components/Features";
import Architecture from "../components/Architecture";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      {/* Navigation Header */}
      <header className="header">
        <div className="container nav-container">
          <div className="logo-text">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
              <line x1="15" y1="3" x2="15" y2="21" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="3" y1="15" x2="21" y2="15" />
            </svg>
            <span>RegAlloc Sim</span>
          </div>
          <nav>
            <ul className="nav-links">
              <li><a href="#about" className="nav-link">About</a></li>
              <li><a href="#simulator" className="nav-link">Simulator</a></li>
              <li><a href="#learning" className="nav-link">Concepts</a></li>
              <li><a href="#features" className="nav-link">Features</a></li>
              <li><a href="#architecture" className="nav-link">Architecture</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <Simulator />
        <Learning />
        <Features />
        <Architecture />
      </main>

      <Footer />
    </>
  );
}
