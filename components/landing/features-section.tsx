"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Clock, Brain, Ambulance, ArrowRight } from "lucide-react";

function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

export function FeaturesSection() {
  const { ref, isVisible } = useReveal(0.1);

  return (
    <section id="crisis" className="relative py-24 lg:py-32 bg-secondary/30 border-y border-primary/10">
      <div ref={ref} className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-20 max-w-3xl">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
            <span className="w-8 h-px bg-primary/50" />
            The Ischemic Crisis
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight text-balance transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Every second in transit,
            <br />
            <span className="text-muted-foreground">the brain is dying.</span>
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 lg:gap-6">
          {/* Data Point 1: large card */}
          <article
            className={`md:col-span-4 group relative overflow-hidden bg-primary text-primary-foreground p-8 lg:p-12 flex flex-col justify-between min-h-[340px] rounded-sm transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="absolute inset-0 aura-navy-deep opacity-60 pointer-events-none" />
            <div className="relative flex items-center gap-3 text-primary-foreground/70 font-mono text-xs uppercase tracking-widest">
              <Clock className="w-4 h-4" />
              The cost of delay
            </div>
            <div className="relative">
              <div className="text-6xl lg:text-8xl font-display leading-none mb-4">1.9 Million</div>
              <p className="text-lg lg:text-xl text-primary-foreground/80 leading-relaxed max-w-xl">
                Neurons are lost every minute of untreated ischemia. In stroke care, transport time
                is the enemy, and the clock starts long before the patient reaches the hospital.
              </p>
            </div>
            <div className="absolute -right-10 -bottom-10 w-56 h-56 rounded-full border border-primary-foreground/15 group-hover:scale-110 transition-transform duration-700" />
          </article>

          {/* Data Point 2: tall card */}
          <article
            className={`md:col-span-2 group relative overflow-hidden rounded-sm border border-primary/15 bg-card p-8 lg:p-10 flex flex-col justify-between min-h-[340px] hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center gap-3 text-primary font-mono text-xs uppercase tracking-widest">
              <Brain className="w-4 h-4" />
              Physics problem
            </div>
            <div>
              <h3 className="text-2xl lg:text-3xl font-display mb-3 leading-tight">
                The Skull Thermal Barrier
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Traditional cooling helmets fail because bone insulates the brain.
                Surface cooling is too slow and triggers violent shivering, which
                actively rewarms the patient.
              </p>
            </div>
          </article>

          {/* Data Point 3: wide card */}
          <article
            className={`md:col-span-6 group relative overflow-hidden rounded-sm border border-primary/15 bg-card p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center gap-8 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center gap-3 text-primary font-mono text-xs uppercase tracking-widest lg:w-48 shrink-0">
              <Ambulance className="w-4 h-4" />
              No standard of care
            </div>
            <div className="lg:flex-1">
              <h3 className="text-2xl lg:text-3xl font-display mb-3 leading-tight">
                The Prehospital Gap
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-3xl">
                Current intravascular cooling is far too invasive for the back of an
                ambulance. The result is a critical blind spot: there is{" "}
                <span className="text-foreground font-medium">zero standard of care</span>{" "}
                for neuroprotective cooling in transit, when minutes matter most.
              </p>
            </div>
          </article>
        </div>

        {/* Link to full page */}
        <div className="mt-10">
          <Link
            href="/crisis"
            className="group inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-primary hover:gap-3 transition-all"
          >
            See the full ischemic crisis breakdown
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
