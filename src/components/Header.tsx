"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#18181a]/92 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-none"
        >
          <span className="w-8 h-8 border border-[#969369] bg-[#5a5942]/30 flex items-center justify-center font-mono text-xs text-white relative">
            <span className="w-2.5 h-2.5 rounded-full border border-[#57d6ff] group-hover:scale-125 transition-transform" />
          </span>
          <div className="leading-none">
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white block">
              {SITE_DOMAIN}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#969369] hidden sm:block">
              OPTICAL FIELD SIMULATOR // US
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          <Link
            href="/#simulator"
            className="px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#d4d4dc] hover:text-white hover:bg-white/5 transition-colors"
          >
            Simulator
          </Link>
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              className="px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#a6a6ae] hover:text-white hover:bg-white/5 transition-colors"
            >
              {c.shortName}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              openChat(
                "Help me choose the right telescope and eyepieces for Saturn, Jupiter, and the Orion Nebula."
              )
            }
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 bg-[#5a5942] hover:bg-[#6e6c4d] border border-[#969369]/60 text-[#f5f5f0] font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#57d6ff]" />
            Ask Optical AI
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden px-3 py-1.5 border border-white/15 font-mono text-xs uppercase text-white cursor-pointer"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden border-t border-white/10 bg-[#141416] px-4 py-4 space-y-1">
          <Link
            href="/#simulator"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#969369] border-b border-white/5"
          >
            00 // Eyepiece View Simulator
          </Link>
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#d4d4dc] hover:bg-white/5"
            >
              {c.code} // {c.shortName}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-wrap gap-3 px-3">
            <Link
              href="/about/"
              onClick={() => setMobileOpen(false)}
              className="font-mono text-[11px] text-[#969369]"
            >
              Methodology
            </Link>
            <Link
              href="/affiliate-disclosure/"
              onClick={() => setMobileOpen(false)}
              className="font-mono text-[11px] text-[#969369]"
            >
              Affiliate Disclosure
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
