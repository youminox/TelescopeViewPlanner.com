"use client";

import { useState } from "react";

type CompareMode = "aperture" | "bortle";

export default function ApertureComparisonSlider() {
  const [mode, setMode] = useState<CompareMode>("aperture");
  const [split, setSplit] = useState<number>(50);

  const isAperture = mode === "aperture";

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 reveal-on-scroll">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
            II // INTERACTIVE OPTICAL CONTRAST STUDY
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Why Aperture &amp; Dark Skies Beat Box-Printed Magnification
          </h2>
          <p className="text-sm sm:text-base text-[#b6b6be] leading-relaxed">
            Department-store telescopes advertise impossible &quot;675x power&quot;
            from a 70mm lens. Drag the reticle divider to compare real resolving
            power and light-gathering gain between entry 70mm refractors and an
            8-inch (203mm) Dobsonian—or between Bortle 8 suburbs and Bortle 2
            dark skies.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => setMode("aperture")}
              className={`px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] border cursor-pointer transition-colors ${
                isAperture
                  ? "bg-[#5a5942] border-[#969369] text-white"
                  : "bg-[#1c1c1f] border-white/15 text-[#a6a6ae] hover:text-white"
              }`}
            >
              70mm vs 8&quot; Dobsonian
            </button>
            <button
              type="button"
              onClick={() => setMode("bortle")}
              className={`px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] border cursor-pointer transition-colors ${
                !isAperture
                  ? "bg-[#5a5942] border-[#969369] text-white"
                  : "bg-[#1c1c1f] border-white/15 text-[#a6a6ae] hover:text-white"
              }`}
            >
              Bortle 8 City vs Bortle 2 Dark
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs">
            <div className="p-3 bg-[#1d1d20] border border-white/10">
              <span className="text-[#8e8e98] block text-[10px] uppercase">
                {isAperture ? "Left · 70mm Refractor" : "Left · Bortle Class 8"}
              </span>
              <span className="text-white font-semibold mt-1 block">
                {isAperture ? "1.66\" Dawes · 100× eye" : "Mag 10.5 limit · Washed sky"}
              </span>
            </div>
            <div className="p-3 bg-[#1d1d20] border border-[#969369]/40">
              <span className="text-[#969369] block text-[10px] uppercase">
                {isAperture ? "Right · 203mm Dobsonian" : "Right · Bortle Class 2"}
              </span>
              <span className="text-white font-semibold mt-1 block">
                {isAperture ? "0.57\" Dawes · 841× eye" : "Mag 14.2 limit · Outer wings"}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative h-[320px] sm:h-[360px] border border-white/15 bg-[#0a0b0e] overflow-hidden select-none">
            {/* Right (Upgraded) Base Layer */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#07080c] via-[#0c0e16] to-[#06070a]">
              {isAperture ? (
                <svg viewBox="0 0 600 360" className="w-full h-full" aria-hidden="true">
                  {/* Crisp 8-inch Saturn + resolved M13 stars */}
                  {[
                    [80, 70], [130, 290], [490, 90], [520, 250], [440, 295],
                    [200, 65], [375, 72], [460, 180], [110, 170], [540, 140],
                  ].map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r="1.4" fill="#ffffff" opacity="0.85" />
                  ))}
                  <ellipse
                    cx="300"
                    cy="180"
                    rx="132"
                    ry="40"
                    transform="rotate(-19 300 180)"
                    fill="none"
                    stroke="#e5d19d"
                    strokeWidth="16"
                  />
                  <ellipse
                    cx="300"
                    cy="180"
                    rx="130"
                    ry="39"
                    transform="rotate(-19 300 180)"
                    fill="none"
                    stroke="#111216"
                    strokeWidth="2.8"
                  />
                  <circle cx="300" cy="180" r="56" fill="#eedbb0" />
                  <path d="M248 172 Q300 185 352 172" stroke="#c3a46d" strokeWidth="7" fill="none" opacity="0.65" />
                  <circle cx="465" cy="112" r="2.6" fill="#ffeec2" />
                </svg>
              ) : (
                <svg viewBox="0 0 600 360" className="w-full h-full" aria-hidden="true">
                  <defs>
                    <radialGradient id="bortle2M42" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#c5f8f0" stopOpacity="0.95" />
                      <stop offset="40%" stopColor="#4ea6a2" stopOpacity="0.58" />
                      <stop offset="75%" stopColor="#265466" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#07080c" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  {Array.from({ length: 28 }).map((_, i) => (
                    <circle
                      key={i}
                      cx={(i * 89 + 37) % 580 + 10}
                      cy={(i * 61 + 29) % 340 + 10}
                      r={i % 3 === 0 ? 1.5 : 1}
                      fill="#ffffff"
                      opacity="0.82"
                    />
                  ))}
                  <ellipse cx="300" cy="180" rx="185" ry="125" fill="url(#bortle2M42)" />
                  <circle cx="296" cy="176" r="2.4" fill="#fff" />
                  <circle cx="305" cy="179" r="2.1" fill="#fff" />
                  <circle cx="300" cy="185" r="2.0" fill="#fff" />
                </svg>
              )}
              <span className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-[0.14em] bg-[#5a5942]/85 text-white px-2.5 py-1 border border-[#969369]">
                {isAperture ? "8-Inch (203mm) · 180×" : "Bortle 2 Dark Sky"}
              </span>
            </div>

            {/* Left Clipped Layer */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                clipPath: `inset(0 ${100 - split}% 0 0)`,
                background: isAperture
                  ? "linear-gradient(135deg, #101218 0%, #151720 100%)"
                  : "linear-gradient(135deg, #272b38 0%, #303442 100%)",
              }}
            >
              {isAperture ? (
                <svg viewBox="0 0 600 360" className="w-full h-full" aria-hidden="true">
                  <g style={{ filter: "blur(2.2px)" }} opacity="0.82">
                    <ellipse
                      cx="300"
                      cy="180"
                      rx="70"
                      ry="21"
                      transform="rotate(-19 300 180)"
                      fill="none"
                      stroke="#cbb88d"
                      strokeWidth="9"
                    />
                    <circle cx="300" cy="180" r="30" fill="#d7c69d" />
                    <circle cx="302" cy="180" r="31" fill="none" stroke="#806bff" strokeWidth="2.5" opacity="0.45" />
                  </g>
                </svg>
              ) : (
                <svg viewBox="0 0 600 360" className="w-full h-full" aria-hidden="true">
                  <defs>
                    <radialGradient id="bortle8M42" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#d8e0e4" stopOpacity="0.6" />
                      <stop offset="50%" stopColor="#859099" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#2b2f3d" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="300" cy="180" rx="68" ry="48" fill="url(#bortle8M42)" />
                  <circle cx="297" cy="177" r="2" fill="#e5e9f0" />
                  <circle cx="304" cy="180" r="1.8" fill="#e5e9f0" />
                </svg>
              )}
              <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.14em] bg-[#18181a]/90 text-[#d4d4dc] px-2.5 py-1 border border-white/20">
                {isAperture ? "70mm Entry · 100×" : "Bortle 8 City Sky"}
              </span>
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-[#969369] pointer-events-none"
              style={{ left: `${split}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-[#5a5942] border border-white text-white font-mono text-xs flex items-center justify-center shadow-lg">
                ⇄
              </div>
            </div>

            {/* Accessible Range Overlay */}
            <input
              type="range"
              min={10}
              max={90}
              value={split}
              aria-label="Compare optical views slider"
              onChange={(e) => setSplit(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
