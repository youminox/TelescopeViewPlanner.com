import AmazonButton from "@/components/AmazonButton";
import type { AmazonGearItem } from "@/lib/amazon";

interface AmazonProductCardProps {
  item: {
    badge: string;
    brand?: string;
    title: string;
    subtitle: string;
    specs: string[];
    queryUS: string;
    queryES?: string;
    ctaLabel?: string;
  };
}

export default function AmazonProductCard({ item }: AmazonProductCardProps) {
  return (
    <aside className="hud-card p-5 sm:p-6 flex flex-col justify-between gap-4 relative">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#b9b68a] bg-[#5a5942]/30 border border-[#969369]/40 px-2 py-0.5">
            {item.badge}
          </span>
          {item.brand ? (
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8e8e98]">
              {item.brand}
            </span>
          ) : null}
        </div>
        <h3 className="font-display text-lg font-bold text-white leading-snug">
          {item.title}
        </h3>
        <p className="text-sm text-[#b6b6be] leading-relaxed">{item.subtitle}</p>
        <ul className="space-y-1.5 pt-1">
          {item.specs.map((spec, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs text-[#d1d1d8] font-mono"
            >
              <span className="text-[#969369] mt-0.5">▸</span>
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <AmazonButton
          queryUS={item.queryUS}
          queryES={item.queryES}
          label={item.ctaLabel || "Check Price on Amazon"}
          variant="compact"
        />
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c7c86]">
          Affiliate Link
        </span>
      </div>
    </aside>
  );
}

export function AmazonGearRow({
  items,
  heading = "Recommended Optical Gear on Amazon",
  subheading = "Verified models matched to this observing setup — links auto-route to Amazon US or Amazon Spain.",
}: {
  items: AmazonGearItem[];
  heading?: string;
  subheading?: string;
}) {
  return (
    <section className="my-10 border border-white/10 bg-[#1a1a1d]/90 p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369] mb-1">
            VERIFIED HARDWARE // AMAZON ASSOCIATES
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            {heading}
          </h2>
          <p className="text-sm text-[#a6a6ae] mt-1">{subheading}</p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#84848e] border border-white/10 px-2.5 py-1 self-start">
          REL=&quot;NOFOLLOW SPONSORED&quot;
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <AmazonProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
