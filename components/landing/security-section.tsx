"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { MapPin, DollarSign, ArrowRight } from "lucide-react";

export function SecuritySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-foreground/[0.02] border-y border-foreground/10 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-20 max-w-3xl">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Socio-Economic Impact
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight text-balance transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Neuroprotection that
            <br />
            <span className="text-muted-foreground">scales to everyone.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Cost contrast */}
          <article
            className={`lg:col-span-7 border border-foreground/10 bg-background p-8 lg:p-12 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center gap-3 text-muted-foreground font-mono text-xs uppercase tracking-widest mb-10">
              <DollarSign className="w-4 h-4" />
              The cost equation
            </div>

            <div className="grid sm:grid-cols-2 gap-8 sm:gap-6">
              <div className="relative">
                <div className="text-5xl lg:text-7xl font-display tracking-tight">$29.04</div>
                <div className="mt-3 text-muted-foreground leading-relaxed">
                  Scalable prototype cost of a single StrokeShield wearable.
                </div>
                <div className="mt-6 h-2 bg-foreground w-full" />
              </div>

              <div className="relative">
                <div className="text-5xl lg:text-7xl font-display tracking-tight text-muted-foreground">
                  $1,000s
                </div>
                <div className="mt-3 text-muted-foreground leading-relaxed">
                  Typical cost of current invasive intravascular cooling interventions.
                </div>
                <div className="mt-6 h-2 bg-foreground/15 w-full" />
              </div>
            </div>

            <p className="mt-10 text-lg text-foreground/80 leading-relaxed max-w-2xl">
              At a fraction of the cost of existing interventions, StrokeShield can be
              stocked in every ambulance, not just flagship hospitals.
            </p>
          </article>

          {/* Rural equity */}
          <article
            className={`lg:col-span-5 relative overflow-hidden bg-primary text-primary-foreground p-8 lg:p-12 flex flex-col justify-between transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="absolute inset-0 aura-navy-deep opacity-40 pointer-events-none" />
            <div className="relative flex items-center gap-3 text-primary-foreground/60 font-mono text-xs uppercase tracking-widest">
              <MapPin className="w-4 h-4" />
              Rural Equity
            </div>
            <div className="relative mt-10">
              <h3 className="text-2xl lg:text-3xl font-display mb-4 leading-tight">
                Extending the window for everyone, everywhere.
              </h3>
              <p className="text-primary-foreground/70 leading-relaxed">
                For patients living hours from a primary stroke center, transport time
                is often fatal. By cooling the carotid in transit, StrokeShield extends
                the therapeutic window for rural and remote patients who face long transport times.
              </p>
            </div>
            <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full border border-primary-foreground/10" />
          </article>
        </div>

        <div className="mt-10">
          <Link
            href="/impact"
            className="group inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-primary hover:gap-3 transition-all"
          >
            See full impact analysis &amp; device comparison
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
