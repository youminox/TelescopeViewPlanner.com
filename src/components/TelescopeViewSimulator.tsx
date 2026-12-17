"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  CELESTIAL_TARGETS,
  EYEPIECE_PRESETS,
  TELESCOPE_PRESETS,
  calculateOpticalMetrics,
  type CelestialTarget,
} from "@/data/telescopePresets";

function TargetThumbnailSVG({ target }: { target: CelestialTarget }) {
  if (target.id === "saturn") {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <rect width="64" height="64" fill="#101014" />
        <ellipse
          cx="32"
          cy="32"
          rx="23"
          ry="7.5"
          transform="rotate(-22 32 32)"
          fill="none"
          stroke="#d9c28a"
          strokeWidth="3.2"
          opacity="0.9"
        />
        <circle cx="32" cy="32" r="10.5" fill="#e6cf99" />
        <ellipse
          cx="32"
          cy="32"
          rx="23"
          ry="7.5"
          transform="rotate(-22 32 32)"
          fill="none"
          stroke="#9d8656"
          strokeWidth="1"
          strokeDasharray="24 40"
        />
      </svg>
    );
  }
  if (target.id === "jupiter") {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <rect width="64" height="64" fill="#101014" />
        <circle cx="32" cy="32" r="14" fill="#e5c89e" />
        <rect x="18" y="25" width="28" height="3.2" fill="#a8643e" opacity="0.85" />
        <rect x="18" y="34" width="28" height="3.6" fill="#9a5634" opacity="0.85" />
        <ellipse cx="37" cy="36" rx="3.4" ry="2" fill="#c94b2d" />
        <circle cx="11" cy="39" r="1.4" fill="#f5f5f7" />
        <circle cx="53" cy="25" r="1.4" fill="#f5f5f7" />
      </svg>
    );
  }
  if (target.id === "mars") {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <rect width="64" height="64" fill="#101014" />
        <circle cx="32" cy="32" r="13" fill="#d36841" />
        <path d="M25 22 Q32 27 39 22 Q32 18 25 22 Z" fill="#f4f7fb" opacity="0.9" />
        <path d="M23 35 Q31 29 41 37 Q32 43 23 35 Z" fill="#7c341d" opacity="0.55" />
      </svg>
    );
  }
  if (target.id === "moon") {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <rect width="64" height="64" fill="#101014" />
        <circle cx="32" cy="32" r="17" fill="#cdd2da" />
        <circle cx="26" cy="26" r="4.5" fill="#9ea5b0" stroke="#eff2f7" strokeWidth="0.9" />
        <circle cx="39" cy="35" r="5.5" fill="#8f96a2" stroke="#e5e8ef" strokeWidth="0.8" />
        <circle cx="31" cy="40" r="2.6" fill="#7e8591" />
      </svg>
    );
  }
  if (target.id === "orion-nebula") {
    return (
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <rect width="64" height="64" fill="#0d1115" />
        <radialGradient id="thumbM42" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#aef2eb" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#4f9999" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0d1115" stopOpacity="0" />
        </radialGradient>
        <ellipse cx="32" cy="32" rx="22" ry="17" fill="url(#thumbM42)" />
        <circle cx="31" cy="31" r="1.2" fill="#fff" />
        <circle cx="33.5" cy="32" r="1.1" fill="#fff" />
        <circle cx="32" cy="34" r="1" fill="#fff" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
      <rect width="64" height="64" fill="#0d1016" />
      <radialGradient id="thumbM31" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f5f8ff" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#92a8d1" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#0d1016" stopOpacity="0" />
      </radialGradient>
      <ellipse
        cx="32"
        cy="32"
        rx="25"
        ry="9.5"
        transform="rotate(-28 32 32)"
        fill="url(#thumbM31)"
      />
    </svg>
  );
}

export default function TelescopeViewSimulator() {
  const [presetId, setPresetId] = useState<string>(TELESCOPE_PRESETS[0].id);
  const [apertureMm, setApertureMm] = useState<number>(
    TELESCOPE_PRESETS[0].apertureMm
  );
  const [focalLengthMm, setFocalLengthMm] = useState<number>(
    TELESCOPE_PRESETS[0].focalLengthMm
  );
  const [eyepieceMm, setEyepieceMm] = useState<number>(
    TELESCOPE_PRESETS[0].defaultEyepieceMm
  );
  const [afovDeg, setAfovDeg] = useState<number>(60);
  const [barlow, setBarlow] = useState<number>(1);
  const [bortle, setBortle] = useState<number>(5);
  const [targetIndex, setTargetIndex] = useState<number>(0);

  const activePreset = useMemo(
    () => TELESCOPE_PRESETS.find((p) => p.id === presetId) ?? TELESCOPE_PRESETS[0],
    [presetId]
  );

  const target = CELESTIAL_TARGETS[targetIndex];

  const metrics = useMemo(
    () =>
      calculateOpticalMetrics({
        apertureMm,
        focalLengthMm,
        eyepieceMm,
        afovDeg,
        barlow,
        bortle,
      }),
    [apertureMm, focalLengthMm, eyepieceMm, afovDeg, barlow, bortle]
  );

  function selectPreset(id: string) {
    const found = TELESCOPE_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(found.id);
    setApertureMm(found.apertureMm);
    setFocalLengthMm(found.focalLengthMm);
    setEyepieceMm(found.defaultEyepieceMm);
  }

  function stepTarget(delta: number) {
    setTargetIndex(
      (prev) => (prev + delta + CELESTIAL_TARGETS.length) % CELESTIAL_TARGETS.length
    );
  }

  // Apparent size ratio inside the 320px diameter eyepiece reticle viewport
  const tfovArcsec = Math.max(60, metrics.tfovDeg * 3600);
  const rawFraction =
    (target.ringArcsec || target.angularArcsec) / tfovArcsec;
  // Clamp visually so very tiny disks remain legible while preserving real scale feel
  const apparentPx = Math.min(285, Math.max(16, rawFraction * 290));

  // Optical blur & contrast simulation driven by aperture Dawes limit, over-magnification & Bortle
  const blurPx = metrics.isOverMagnified
    ? Math.min(4.2, ((metrics.magnification - metrics.maxUsefulMag) / 90) + 1.1)
    : apertureMm < 85
    ? 0.75
    : 0.18;

  const skyGlowOpacity = Math.min(0.42, Math.max(0.02, (bortle - 1) * 0.048));
  const dsoVisibility =
    target.category === "Nebula" || target.category === "Galaxy"
      ? Math.max(
          0.18,
          Math.min(
            1,
            (apertureMm / 190) * (1 - (bortle - 1) * 0.082) * Math.min(1.15, metrics.exitPupilMm / 2.2)
          )
        )
      : Math.max(0.45, Math.min(1, metrics.exitPupilMm / 0.85));

  const recommendedEyepiece = useMemo(() => {
    if (target.category === "Nebula" || target.category === "Galaxy") {
      return EYEPIECE_PRESETS[3]; // 25mm wide-field
    }
    if (focalLengthMm >= 1500) {
      return EYEPIECE_PRESETS[1]; // 9mm Celestron X-Cel LX
    }
    return EYEPIECE_PRESETS[0]; // 6mm Svbony Redline
  }, [target.category, focalLengthMm]);

  const counterText = `${target.indexLabel}/0${CELESTIAL_TARGETS.length}`;

  return (
    <section
      id="simulator"
      className="relative hud-grid-bg hud-noise border-b border-white/10 overflow-hidden"
    >
      {/* Subtle diagonal viewfinder crosshairs echoing Form Study */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 820"
      >
        <line x1="0" y1="820" x2="1440" y2="0" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="0" y1="0" x2="1440" y2="820" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="720" cy="410" r="340" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 5" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10 lg:pt-10 lg:pb-12">
        {/* Top Four-Corner HUD Chrome (Form Study signature) */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6 lg:mb-8">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#b6b6be]">
            <span className="inline-flex items-center justify-center w-6 h-6 border border-white/20 text-white">
              I
            </span>
            <span>OPTICAL VIEW SIMULATOR · {activePreset.brand.toUpperCase()}</span>
          </div>
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#a6a6ae] text-right max-w-xs leading-relaxed">
            CALIBRATE APERTURE, FOCAL LENGTH &amp; EYEPIECE. SWITCH TARGETS TO INSPECT REAL APPARENT SCALE.
          </p>
        </div>

        {/* Main Asymmetric Composition: Left Editorial/Controls + Center Orbital Eyepiece Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column (5 cols): Bold Form Study Display Headline + Optical Controls */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-bold text-white tracking-tight leading-[0.96]">
                Optics &amp;
                <br />
                Apparent Scale
              </h1>
              <p className="mt-4 font-mono text-xs sm:text-[13px] text-[#b6b6be] leading-relaxed max-w-md">
                Every eyepiece alters magnification, exit pupil, and true field
                of view. Dial in your telescope and test what Saturn, Jupiter,
                or Orion actually look like before buying gear.
              </p>
            </div>

            {/* Compact Precision Control Deck */}
            <div className="bg-[#1c1c1f]/90 border border-white/12 p-4 space-y-3.5">
              <div>
                <label
                  htmlFor="scope-preset"
                  className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#969369] mb-1.5"
                >
                  Real Amazon Telescope Preset
                </label>
                <select
                  id="scope-preset"
                  value={presetId}
                  onChange={(e) => selectPreset(e.target.value)}
                  className="w-full bg-[#131315] border border-white/15 px-3 py-2 font-mono text-xs text-white focus:outline-none focus:border-[#969369]"
                >
                  {TELESCOPE_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.apertureMm}mm / {p.focalLengthMm}mm
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between font-mono text-[10px] uppercase text-[#b6b6be] mb-1">
                    <label htmlFor="aperture-slider">Aperture</label>
                    <span className="text-white">{apertureMm} mm</span>
                  </div>
                  <input
                    id="aperture-slider"
                    type="range"
                    min={60}
                    max={305}
                    step={5}
                    value={apertureMm}
                    onChange={(e) => setApertureMm(Number(e.target.value))}
                    className="hud-range"
                  />
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px] uppercase text-[#b6b6be] mb-1">
                    <label htmlFor="focal-slider">Focal Length</label>
                    <span className="text-white">{focalLengthMm} mm</span>
                  </div>
                  <input
                    id="focal-slider"
                    type="range"
                    min={350}
                    max={2350}
                    step={50}
                    value={focalLengthMm}
                    onChange={(e) => setFocalLengthMm(Number(e.target.value))}
                    className="hud-range"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between font-mono text-[10px] uppercase text-[#b6b6be] mb-1">
                    <label htmlFor="eyepiece-slider">Eyepiece</label>
                    <span className="text-white">{eyepieceMm} mm</span>
                  </div>
                  <input
                    id="eyepiece-slider"
                    type="range"
                    min={4}
                    max={40}
                    step={1}
                    value={eyepieceMm}
                    onChange={(e) => setEyepieceMm(Number(e.target.value))}
                    className="hud-range"
                  />
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px] uppercase text-[#b6b6be] mb-1">
                    <label htmlFor="afov-slider">AFOV</label>
                    <span className="text-white">{afovDeg}°</span>
                  </div>
                  <input
                    id="afov-slider"
                    type="range"
                    min={45}
                    max={100}
                    step={2}
                    value={afovDeg}
                    onChange={(e) => setAfovDeg(Number(e.target.value))}
                    className="hud-range"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="block font-mono text-[10px] uppercase text-[#b6b6be] mb-1.5">
                    Barlow Lens
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                    {[1, 2, 3].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBarlow(b)}
                        className={`py-1 font-mono text-xs border transition-colors cursor-pointer ${
                          barlow === b
                            ? "bg-[#5a5942] border-[#969369] text-white"
                            : "bg-[#131315] border-white/15 text-[#9a9aa4] hover:text-white"
                        }`}
                      >
                        {b}x
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px] uppercase text-[#b6b6be] mb-1">
                    <label htmlFor="bortle-slider">Bortle Sky</label>
                    <span className="text-white">Class {bortle}</span>
                  </div>
                  <input
                    id="bortle-slider"
                    type="range"
                    min={1}
                    max={9}
                    step={1}
                    value={bortle}
                    onChange={(e) => setBortle(Number(e.target.value))}
                    className="hud-range mt-2"
                  />
                </div>
              </div>
            </div>

            {/* Signature Form Study Olive Reticle CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <AmazonButton
                queryUS={activePreset.queryUS}
                queryES={activePreset.queryES}
                label={`Inspect ${activePreset.brand} on Amazon`}
                variant="reticle"
              />
              <Link
                href={`/${activePreset.reviewCluster}/${activePreset.reviewSlug}/`}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#b9b68a] hover:text-white underline underline-offset-4"
              >
                Read Full Scope Review →
              </Link>
            </div>
          </div>

          {/* Center / Right Column (7 cols): Chromasphere Orbital Eyepiece Canvas + Bottom-Right 01/06 Switcher */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
              {/* Tilted Prismatic Orbital Rings (Form Study visual motif) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 460 460"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <defs>
                  <linearGradient id="chromaRing1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#57d6ff" stopOpacity="0.55" />
                    <stop offset="50%" stopColor="#969369" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#f2a950" stopOpacity="0.55" />
                  </linearGradient>
                  <linearGradient id="chromaRing2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#d65cff" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#57d6ff" stopOpacity="0.5" />
                  </linearGradient>
                </defs>
                <g className="origin-center animate-orbit-slow">
                  <ellipse
                    cx="230"
                    cy="230"
                    rx="212"
                    ry="96"
                    transform="rotate(-24 230 230)"
                    fill="none"
                    stroke="url(#chromaRing1)"
                    strokeWidth="1.2"
                  />
                </g>
                <g className="origin-center animate-orbit-reverse">
                  <ellipse
                    cx="230"
                    cy="230"
                    rx="206"
                    ry="86"
                    transform="rotate(32 230 230)"
                    fill="none"
                    stroke="url(#chromaRing2)"
                    strokeWidth="1.1"
                  />
                </g>
                <circle
                  cx="230"
                  cy="230"
                  r="172"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
              </svg>

              {/* Circular Eyepiece FOV Simulation Aperture */}
              <div
                className="relative w-[290px] h-[290px] sm:w-[320px] sm:h-[320px] rounded-full border border-white/25 overflow-hidden flex items-center justify-center shadow-[0_0_60px_rgba(87,214,255,0.12)]"
                style={{
                  background: `radial-gradient(circle at 50% 50%, rgba(28,34,48,${skyGlowOpacity}) 0%, rgba(10,11,15,0.98) 78%, #070709 100%)`,
                }}
              >
                {/* Background Starfield */}
                <svg
                  viewBox="0 0 320 320"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {[
                    [42, 68, 1.1],
                    [264, 84, 1.3],
                    [78, 240, 1.0],
                    [236, 250, 1.2],
                    [118, 44, 0.9],
                    [280, 182, 1.0],
                    [48, 174, 1.2],
                    [198, 56, 0.8],
                    [146, 276, 1.1],
                  ].map(([cx, cy, r], i) => (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="#ffffff"
                      opacity={Math.max(0.15, 0.85 - bortle * 0.07)}
                    />
                  ))}
                  {/* Eyepiece Reticle Hairlines */}
                  <line x1="160" y1="8" x2="160" y2="30" stroke="#969369" strokeWidth="1" opacity="0.6" />
                  <line x1="160" y1="290" x2="160" y2="312" stroke="#969369" strokeWidth="1" opacity="0.6" />
                  <line x1="8" y1="160" x2="30" y2="160" stroke="#969369" strokeWidth="1" opacity="0.6" />
                  <line x1="290" y1="160" x2="312" y2="160" stroke="#969369" strokeWidth="1" opacity="0.6" />
                </svg>

                {/* Rendered Celestial Object Scaled by Exact Optical TFOV */}
                <div
                  className="relative flex items-center justify-center transition-all duration-300"
                  style={{
                    width: `${apparentPx}px`,
                    height: `${apparentPx}px`,
                    filter: `blur(${blurPx.toFixed(2)}px)`,
                    opacity: dsoVisibility,
                  }}
                  role="img"
                  aria-label={`Simulated eyepiece view of ${target.name} at ${Math.round(
                    metrics.magnification
                  )}x magnification through a ${apertureMm}mm telescope`}
                >
                  {target.id === "saturn" ? (
                    <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                      {/* Chromatic dispersion fringe on fast achromats */}
                      {activePreset.chromaticFactor > 0.2 ? (
                        <circle
                          cx="102"
                          cy="100"
                          r="38"
                          fill="none"
                          stroke="#8f6bff"
                          strokeWidth="3"
                          opacity={activePreset.chromaticFactor * 0.65}
                        />
                      ) : null}
                      <ellipse
                        cx="100"
                        cy="100"
                        rx="90"
                        ry="28"
                        transform="rotate(-22 100 100)"
                        fill="none"
                        stroke="#dfca96"
                        strokeWidth="12"
                        opacity="0.92"
                      />
                      {apertureMm >= 125 && metrics.magnification >= 130 ? (
                        <ellipse
                          cx="100"
                          cy="100"
                          rx="89"
                          ry="27.5"
                          transform="rotate(-22 100 100)"
                          fill="none"
                          stroke="#181715"
                          strokeWidth="2.1"
                          opacity="0.88"
                        />
                      ) : null}
                      <circle cx="100" cy="100" r="39" fill="#ead6a5" />
                      <path
                        d="M64 95 Q100 104 136 95"
                        stroke="#c3a76f"
                        strokeWidth="6"
                        fill="none"
                        opacity="0.6"
                      />
                    </svg>
                  ) : target.id === "jupiter" ? (
                    <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                      <defs>
                        <clipPath id="jupClip">
                          <circle cx="100" cy="100" r="64" />
                        </clipPath>
                      </defs>
                      <circle cx="100" cy="100" r="64" fill="#e9d2ad" />
                      <g clipPath="url(#jupClip)">
                        <rect x="30" y="70" width="140" height="12" fill="#a86741" opacity="0.82" />
                        <rect x="30" y="106" width="140" height="15" fill="#9a5634" opacity="0.86" />
                        <rect x="30" y="54" width="140" height="7" fill="#c79e72" opacity="0.65" />
                        <rect x="30" y="132" width="140" height="8" fill="#bf966a" opacity="0.65" />
                        {apertureMm >= 100 && metrics.magnification >= 110 ? (
                          <ellipse cx="122" cy="113" rx="14" ry="8" fill="#cf5334" opacity="0.9" />
                        ) : null}
                      </g>
                      <circle cx="-12" cy="128" r="3.2" fill="#fff7e2" />
                      <circle cx="212" cy="76" r="3" fill="#fff7e2" />
                    </svg>
                  ) : target.id === "mars" ? (
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                      <circle cx="100" cy="100" r="68" fill="#d46b44" />
                      <path d="M68 42 Q100 60 132 42 Q100 26 68 42 Z" fill="#f7f9fc" opacity="0.92" />
                      <path
                        d="M52 106 Q92 84 144 114 Q108 148 52 106 Z"
                        fill="#7f351e"
                        opacity={apertureMm >= 120 ? 0.55 : 0.25}
                      />
                    </svg>
                  ) : target.id === "moon" ? (
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                      <circle cx="100" cy="100" r="88" fill="#cfd4dc" />
                      <circle cx="76" cy="76" r="24" fill="#9ea5b0" stroke="#f2f4f8" strokeWidth="3.5" />
                      <circle cx="76" cy="76" r="4" fill="#e5e9f0" />
                      <circle cx="130" cy="118" r="30" fill="#8b929e" stroke="#e4e8ef" strokeWidth="3" />
                      <circle cx="88" cy="142" r="14" fill="#7c838f" stroke="#d9dde6" strokeWidth="2" />
                      <path d="M140 16 A88 88 0 0 1 140 184 L190 184 L190 16 Z" fill="#0d0e12" opacity="0.58" />
                    </svg>
                  ) : target.id === "orion-nebula" ? (
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                      <defs>
                        <radialGradient id="simM42" cx="50%" cy="48%" r="52%">
                          <stop offset="0%" stopColor={apertureMm >= 180 ? "#b9f4ec" : "#dce6e8"} stopOpacity="0.92" />
                          <stop offset="42%" stopColor={apertureMm >= 180 ? "#4f9a96" : "#809096"} stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#090b0f" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <ellipse cx="100" cy="100" rx="92" ry="74" fill="url(#simM42)" />
                      <path d="M98 92 Q125 65 158 84 Q122 108 100 100 Z" fill="#0d1117" opacity="0.55" />
                      {/* Trapezium 4 stars */}
                      <circle cx="96" cy="96" r="2.2" fill="#ffffff" />
                      <circle cx="103" cy="98" r="2.0" fill="#ffffff" />
                      <circle cx="99" cy="103" r="1.9" fill="#ffffff" />
                      <circle cx="105" cy="104" r="1.7" fill="#ffffff" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                      <defs>
                        <radialGradient id="simM31" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
                          <stop offset="30%" stopColor="#c9d6ed" stopOpacity="0.55" />
                          <stop offset="68%" stopColor="#778bb0" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#090b0f" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <ellipse
                        cx="100"
                        cy="100"
                        rx="96"
                        ry="34"
                        transform="rotate(-26 100 100)"
                        fill="url(#simM31)"
                      />
                      <circle cx="122" cy="70" r="6" fill="#d9e3f5" opacity="0.5" />
                    </svg>
                  )}
                </div>

                {/* Inside-Eyepiece Top/Bottom Micro Telemetry */}
                <span className="absolute top-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#969369]">
                  {target.catalog} · {Math.round(metrics.magnification)}x
                </span>
                <span className="absolute bottom-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#a6a6ae]">
                  TFOV {metrics.tfovDeg.toFixed(2)}° ({Math.round(metrics.tfovArcmin)}&apos;)
                </span>
              </div>
            </div>

            {/* Bottom Controls Row: Bottom-Left Olive Arrows + Bottom-Right Oversized 01/06 Counter & 6 Target Thumbnails */}
            <div className="w-full mt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5">
              {/* Bottom-Left Pagination Reticle Pair */}
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#969369]">
                  {target.name}
                </p>
                <div className="inline-flex items-center gap-2 p-1.5 border border-[#969369]/45 bg-[#1a1a1d]">
                  <button
                    type="button"
                    aria-label="Previous celestial target"
                    onClick={() => stepTarget(-1)}
                    className="w-9 h-9 bg-[#5a5942] hover:bg-[#6e6c4d] text-[#f5f5f0] font-mono text-sm flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next celestial target"
                    onClick={() => stepTarget(1)}
                    className="w-9 h-9 bg-[#5a5942] hover:bg-[#6e6c4d] text-[#f5f5f0] font-mono text-sm flex items-center justify-center cursor-pointer transition-colors"
                  >
                    →
                  </button>
                </div>
              </div>

              {/* Bottom-Right Oversized Counter + 6 Square Target Thumbnails with Active 8-Node White Selection Frame */}
              <div className="flex flex-col items-start sm:items-end gap-2.5 w-full sm:w-auto">
                <div className="font-display text-4xl sm:text-5xl font-bold text-white leading-none tracking-tight">
                  {counterText}
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {CELESTIAL_TARGETS.map((item, idx) => {
                    const isActive = idx === targetIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTargetIndex(idx)}
                        title={item.name}
                        aria-label={`Simulate ${item.name}`}
                        aria-pressed={isActive}
                        className={`w-11 h-11 sm:w-12 sm:h-12 p-0.5 bg-[#121215] border transition-transform cursor-pointer ${
                          isActive
                            ? "reticle-active-frame border-white scale-105"
                            : "border-white/15 opacity-75 hover:opacity-100"
                        }`}
                      >
                        <TargetThumbnailSVG target={item} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Optical Readout Strip + Contextual Eyepiece Recommendation */}
        <div className="mt-8 border border-white/12 bg-[#161618]/95 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#b9b68a]">
              OPTICAL TELEMETRY · F/{metrics.focalRatio.toFixed(1)} ·{" "}
              {metrics.lightGatheringVsEye}× HUMAN EYE LIGHT GATHERING
            </span>
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.15em] px-2.5 py-0.5 border ${
                metrics.isOverMagnified || metrics.isExitPupilTooLarge
                  ? "border-amber-400/60 bg-amber-500/15 text-amber-200"
                  : "border-[#969369]/60 bg-[#5a5942]/30 text-[#e4e2be]"
              }`}
            >
              {metrics.statusLabel}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-[#1e1e21] border border-white/8 p-3">
              <p className="font-mono text-[10px] uppercase text-[#8e8e98]">
                Magnification
              </p>
              <p className="font-display text-2xl font-bold text-white mt-0.5">
                {Math.round(metrics.magnification)}×
              </p>
              <p className="font-mono text-[10px] text-[#969369]">
                Max useful: {metrics.maxUsefulMag}×
              </p>
            </div>
            <div className="bg-[#1e1e21] border border-white/8 p-3">
              <p className="font-mono text-[10px] uppercase text-[#8e8e98]">
                True FOV
              </p>
              <p className="font-display text-2xl font-bold text-white mt-0.5">
                {metrics.tfovDeg.toFixed(2)}°
              </p>
              <p className="font-mono text-[10px] text-[#969369]">
                {Math.round(metrics.tfovArcmin)} arcminutes
              </p>
            </div>
            <div className="bg-[#1e1e21] border border-white/8 p-3">
              <p className="font-mono text-[10px] uppercase text-[#8e8e98]">
                Exit Pupil
              </p>
              <p className="font-display text-2xl font-bold text-white mt-0.5">
                {metrics.exitPupilMm.toFixed(2)} mm
              </p>
              <p className="font-mono text-[10px] text-[#969369]">
                Sweet spot: 0.7–5.5 mm
              </p>
            </div>
            <div className="bg-[#1e1e21] border border-white/8 p-3">
              <p className="font-mono text-[10px] uppercase text-[#8e8e98]">
                Dawes&apos; Limit
              </p>
              <p className="font-display text-2xl font-bold text-white mt-0.5">
                {metrics.dawesLimitArcsec.toFixed(2)}&quot;
              </p>
              <p className="font-mono text-[10px] text-[#969369]">
                Angular resolution
              </p>
            </div>
            <div className="bg-[#1e1e21] border border-white/8 p-3">
              <p className="font-mono text-[10px] uppercase text-[#8e8e98]">
                Limiting Mag
              </p>
              <p className="font-display text-2xl font-bold text-white mt-0.5">
                {metrics.limitingMag.toFixed(1)}
              </p>
              <p className="font-mono text-[10px] text-[#969369]">
                At Bortle Class {bortle}
              </p>
            </div>
            <div className="bg-[#1e1e21] border border-white/8 p-3 flex flex-col justify-between">
              <p className="font-mono text-[10px] uppercase text-[#8e8e98]">
                Matched Upgrade
              </p>
              <p className="text-xs font-semibold text-white leading-snug mt-1">
                {recommendedEyepiece.brandModel}
              </p>
              <div className="mt-2">
                <AmazonButton
                  queryUS={recommendedEyepiece.queryUS}
                  queryES={recommendedEyepiece.queryES}
                  label="View Eyepiece"
                  variant="compact"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <p className="mt-3.5 text-xs text-[#a6a6ae] flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-white">{target.name}:</strong>{" "}
              {target.shortNote}
            </span>
            <Link
              href={`/${target.guideCluster}/${target.guideSlug}/`}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57d6ff] hover:underline"
            >
              Read Target Observing Guide →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
