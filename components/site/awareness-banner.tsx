import Link from "next/link";
import { ArrowRight, HeartPulse } from "lucide-react";

export function AwarenessBanner() {
  return (
    <div className="relative z-40 mt-20 border-b border-primary-foreground/10 bg-primary text-primary-foreground">
      <Link
        href="/awareness"
        className="group flex items-center justify-center gap-2 sm:gap-3 px-4 py-2.5 text-center text-xs sm:text-sm transition-colors hover:bg-primary/90"
      >
        <HeartPulse className="hidden sm:block w-4 h-4 shrink-0 text-primary-foreground/80" />
        <span className="font-medium">
          New: our Stroke Awareness Hub is live
        </span>
        <span className="hidden sm:inline text-primary-foreground/70">
          — free BE FAST guides, bilingual pamphlets, and stroke education for your community
        </span>
        <span className="inline-flex items-center gap-1 font-mono uppercase tracking-widest text-[11px] underline underline-offset-4 decoration-primary-foreground/40 group-hover:decoration-primary-foreground">
          Explore
          <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </div>
  );
}
