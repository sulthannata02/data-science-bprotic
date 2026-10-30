'use client';

import React, { useState } from 'react';
import { Sparkles, Activity, ShieldCheck, Zap } from 'lucide-react';

export function HologramCore() {
  const [pulseActive, setPulseActive] = useState(false);

  const triggerPulse = () => {
    setPulseActive(true);
    setTimeout(() => setPulseActive(false), 1200);
  };

  return (
    <div className="holo-core-panel position-relative p-3 p-md-4 rounded-4" onClick={triggerPulse}>
      {/* Sci-fi Corner Brackets */}
      <span className="holo-corner holo-corner-tl"></span>
      <span className="holo-corner holo-corner-tr"></span>
      <span className="holo-corner holo-corner-bl"></span>
      <span className="holo-corner holo-corner-br"></span>

      {/* Top Telemetry Header */}
      <div className="d-flex justify-content-between align-items-center mb-3 holo-telemetry-header">
        <div className="d-flex align-items-center gap-2">
          <span className="holo-reticle-mini"></span>
          <span className="text-xs fw-bold holo-label">QUANTUM DATA CORE // SEC.01</span>
        </div>
        <div className="d-flex align-items-center gap-2 text-xs">
          <span className="holo-dot-live"></span>
          <span className="holo-status-text">ONLINE • 99.8%</span>
        </div>
      </div>

      <div className="row align-items-center g-3">
        {/* Central Rotating Hologram Sphere (Directly from reference) */}
        <div className="col-12 col-md-7 d-flex justify-content-center">
          <div className={`holo-sphere-wrapper position-relative ${pulseActive ? 'holo-pulsing' : ''}`}>
            {/* Outer Concentric Tech Ring (Degree marks & notches) */}
            <svg
              className="holo-ring holo-ring-outer"
              viewBox="0 0 240 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="120"
                cy="120"
                r="112"
                stroke="rgba(0, 240, 255, 0.3)"
                strokeWidth="1.5"
                strokeDasharray="4 8 12 8"
              />
              <circle
                cx="120"
                cy="120"
                r="104"
                stroke="rgba(0, 240, 255, 0.45)"
                strokeWidth="1"
                strokeDasharray="24 6 12 6"
              />
              {/* Corner tick marks */}
              <path d="M120 4 V16 M120 224 V236 M4 120 H16 M224 120 H236" stroke="#00f0ff" strokeWidth="2" />
              {/* Angle Degree Ticks */}
              <text x="122" y="14" fill="#00f0ff" fontSize="7" fontFamily="monospace">000°</text>
              <text x="215" y="123" fill="#00f0ff" fontSize="7" fontFamily="monospace">090°</text>
              <text x="122" y="233" fill="#00f0ff" fontSize="7" fontFamily="monospace">180°</text>
              <text x="8" y="123" fill="#00f0ff" fontSize="7" fontFamily="monospace">270°</text>
            </svg>

            {/* Middle Rotating Counter-Clockwise Segmented Ring */}
            <svg
              className="holo-ring holo-ring-middle"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="100"
                cy="100"
                r="88"
                stroke="rgba(0, 240, 255, 0.6)"
                strokeWidth="2"
                strokeDasharray="40 18 8 18"
              />
              <circle
                cx="100"
                cy="100"
                r="74"
                stroke="rgba(56, 189, 248, 0.35)"
                strokeWidth="1"
                strokeDasharray="6 6"
              />
              {/* Crosshair accents */}
              <path d="M100 20 V35 M100 165 V180 M20 100 H35 M165 100 H180" stroke="#7df9ff" strokeWidth="1.5" />
            </svg>

            {/* Inner Clockwise Reticle Ring */}
            <svg
              className="holo-ring holo-ring-inner"
              viewBox="0 0 160 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="80"
                cy="80"
                r="64"
                stroke="rgba(0, 240, 255, 0.75)"
                strokeWidth="1.5"
                strokeDasharray="20 10"
              />
              <polygon
                points="80,24 85,34 75,34"
                fill="#00f0ff"
              />
              <polygon
                points="80,136 85,126 75,126"
                fill="#00f0ff"
              />
            </svg>

            {/* Glowing Plasma Energy Orb (Center of Reference Image) */}
            <div className="holo-plasma-orb">
              <div className="holo-plasma-core"></div>
              <div className="holo-plasma-spark holo-spark-1"></div>
              <div className="holo-plasma-spark holo-spark-2"></div>
              <div className="holo-plasma-spark holo-spark-3"></div>
            </div>

            {/* Micro Crosshair Center */}
            <div className="holo-center-crosshair"></div>
          </div>
        </div>

        {/* Right Side Telemetry Readouts (from Reference Image: Sliders & Radar Gyros) */}
        <div className="col-12 col-md-5">
          <div className="d-flex flex-column gap-3">
            {/* Energy Laser Beam Gauge (Direct from reference image!) */}
            <div className="holo-beam-gauge p-2 rounded-3 border border-subtle">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="text-xs fw-bold holo-text-glow d-flex align-items-center gap-1">
                  <Zap size={12} className="text-accent" />
                  <span>ENERGY_VECTOR // PIPELINE</span>
                </span>
                <span className="text-xs font-monospace holo-cyan-bright">42.8 GB/s</span>
              </div>
              <div className="holo-beam-track position-relative">
                <div className="holo-laser-beam"></div>
                <div className="holo-beam-spark"></div>
              </div>
            </div>

            {/* Telemetry Gauge 2 */}
            <div className="holo-beam-gauge p-2 rounded-3 border border-subtle">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="text-xs fw-bold text-secondary d-flex align-items-center gap-1">
                  <Activity size={12} className="text-accent" />
                  <span>MODEL_ACCURACY // F1-SCORE</span>
                </span>
                <span className="text-xs font-monospace holo-cyan-bright">0.962</span>
              </div>
              <div className="holo-slider-track">
                <div className="holo-slider-fill" style={{ width: '88%' }}></div>
                <span className="holo-slider-knob" style={{ left: '88%' }}></span>
              </div>
            </div>

            {/* Stacked Rotating Radar Reticles (3 Gyros on Right Edge of Reference Image) */}
            <div className="d-flex align-items-center justify-content-between pt-2 border-top border-subtle">
              <div className="d-flex align-items-center gap-2">
                {/* Mini Gyro 1: Data Ingestion */}
                <div className="holo-gyro-item" title="Divisi Data Ingestion">
                  <svg className="holo-gyro-svg holo-spin-slow" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="1.5" strokeDasharray="12 6" />
                    <circle cx="18" cy="18" r="9" stroke="#00f0ff" strokeWidth="1" strokeDasharray="4 4" />
                    <circle cx="18" cy="18" r="3" fill="#7df9ff" />
                  </svg>
                  <span className="holo-gyro-label">P1-3</span>
                </div>

                {/* Mini Gyro 2: Machine Learning */}
                <div className="holo-gyro-item" title="Divisi Machine Learning">
                  <svg className="holo-gyro-svg holo-spin-reverse" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15" stroke="rgba(165, 180, 252, 0.5)" strokeWidth="1.5" strokeDasharray="8 4 16 4" />
                    <circle cx="18" cy="18" r="8" stroke="#a5b4fc" strokeWidth="1" strokeDasharray="6 3" />
                    <circle cx="18" cy="18" r="3" fill="#c7d2fe" />
                  </svg>
                  <span className="holo-gyro-label">P4-6</span>
                </div>

                {/* Mini Gyro 3: Artificial Intelligence */}
                <div className="holo-gyro-item" title="Divisi Artificial Intelligence">
                  <svg className="holo-gyro-svg holo-spin-slow" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15" stroke="rgba(244, 114, 182, 0.5)" strokeWidth="1.5" strokeDasharray="10 8" />
                    <circle cx="18" cy="18" r="8" stroke="#f472b6" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="18" cy="18" r="3" fill="#fbcfe8" />
                  </svg>
                  <span className="holo-gyro-label">P7-9</span>
                </div>
              </div>

              <div className="text-end">
                <span className="badge-holo-pill">9 SECTORS</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Holo Ticker Bar */}
      <div className="d-flex flex-column flex-sm-row flex-wrap justify-content-between align-items-center gap-2 pt-3 mt-3 border-top border-subtle text-xs holo-ticker text-center text-sm-start">
        <span className="holo-tech-code">COORD: UBP_KARAWANG // 107.31°E 6.30°S</span>
        <span className="holo-tech-code">RUNTIME: CLIENT_SIDE // ZERO_LATENCY</span>
        <span className="holo-tap-hint">⚡ KLIK INTI UNTUK PULSA FX</span>
      </div>
    </div>
  );
}
