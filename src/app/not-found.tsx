import Link from "next/link";
import { CLUSTERS } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#969369]">
        404 // TARGET OUTSIDE FIELD OF VIEW
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
        This Optical Coordinate Could Not Be Found
      </h1>
      <p className="text-sm sm:text-base text-[#b6b6be]">
        Return to the interactive telescope view simulator or browse one of our
        six astronomy observing hubs below.
      </p>
      <div className="pt-2 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-reticle">
          Return to Simulator
        </Link>
        <Link href={`/${CLUSTERS[0].slug}/`} className="btn-reticle-ghost">
          Browse Telescope Reviews
        </Link>
      </div>
    </section>
  );
}
