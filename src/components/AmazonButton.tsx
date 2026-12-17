"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonProductUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES?: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  variant?: "reticle" | "ghost" | "compact";
  className?: string;
}

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  variant = "reticle",
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonProductUrl({ queryUS, queryES, asinUS, asinES }, region);

  const variantClasses =
    variant === "compact"
      ? "inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-[#5a5942] hover:bg-[#6e6c4d] text-[#f6f5eb] font-mono text-[11px] uppercase tracking-[0.12em] border border-[#969369]/50 transition-colors"
      : variant === "ghost"
      ? "btn-reticle-ghost"
      : "btn-reticle";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored"
      className={`${variantClasses} ${className}`}
    >
      <span>{label}</span>
      <span aria-hidden="true" className="text-[11px] opacity-80">
        {region === "ES" ? "ES ↗" : "US ↗"}
      </span>
    </a>
  );
}
