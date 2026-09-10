"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const pillars = [
  {
    index: "01",
    eyebrow: "Test 1",
    title: "Biomimetic Phantom Testing",
    description:
      "We built a multi-layered tissue phantom simulating skin, subcutaneous fat, and muscle, with a perfused carotid artery running through it. StrokeShield dropped the simulated arterial temperature to 31.9\u00B0C in just 15 minutes.",
    stat: "0.334\u00B0C/min",
    statLabel: "measured cooling rate",
    rows: [
      { k: "Model", v: "Skin / fat / muscle phantom" },
      { k: "Vessel", v: "Perfused carotid artery" },
      { k: "Target reached", v: "31.9\u00B0C in 15 min" },
    ],
  },
  {
    index: "02",
    eyebrow: "Test 2",
    title: "Fluorescence-Based Acidosis Assay",
    description:
      "Using pH-sensitive fluorescein to model ischemic acidosis, we compared 32 °C and 37 °C. Hypothermic samples held about 25% more fluorescence at two hours.",
    stat: "+25%",
    statLabel: "biochemical retention",
    rows: [
      { k: "Method", v: "pH-sensitive fluorescein" },
      { k: "Hypothermic", v: "32\u00B0C" },
      { k: "Normothermic", v: "37\u00B0C" },
    ],
  },
  {
    index: "03",
    eyebrow: "Test 3",
    title: "Computational Bioheat Modeling",
    description:
      "A 3D Pennes bioheat model projected how carotid cooling affects metabolism. Average modeled CMRO\u2082 fell 33.1% across four temperature-response frameworks.",
    stat: "-33.1%",
    statLabel: "CMRO\u2082 reduction",
    rows: [
      { k: "Model", v: "3D cylindrical Pennes equation" },
      { k: "Output", v: "Cerebral metabolic rate" },
      { k: "Projection", v: "33.1% CMRO\u2082 reduction" },
    ],
  },
];

function Pillar({ pillar, index }: { pillar: (typeof pillars)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const reversed = index % 2 === 1;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`grid lg:grid-cols-2 gap-10 lg:gap-20 items-center py-12 lg:py-16 border-b border-foreground/10 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Text */}
      <div className={reversed ? "lg:order-2" : ""}>
        <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
          <span className="w-8 h-px bg-foreground/30" />
          {pillar.eyebrow}
        </span>
        <h3 className="text-3xl lg:text-5xl font-display tracking-tight mb-6 text-balance">
          {pillar.title}
        </h3>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
          {pillar.description}
        </p>
      </div>

      {/* Data card */}
      <div className={reversed ? "lg:order-1" : ""}>
        <div className="relative border border-foreground/10 bg-foreground/[0.02]">
          <div className="absolute -top-3 left-6 px-2 bg-background font-mono text-xs text-muted-foreground">
            {pillar.index}
          </div>
          <div className="p-8 lg:p-10">
            <div className="text-5xl lg:text-7xl font-display tracking-tight mb-1">
              {pillar.stat}
            </div>
            <div className="text-sm text-muted-foreground font-mono uppercase tracking-widest mb-8">
              {pillar.statLabel}
            </div>
            <dl className="divide-y divide-foreground/10">
              {pillar.rows.map((row) => (
                <div key={row.k} className="flex items-center justify-between py-3">
                  <dt className="text-sm text-muted-foreground">{row.k}</dt>
                  <dd className="text-sm font-medium text-right">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="science" ref={ref} className="relative py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-16 lg:mb-20 max-w-3xl">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            The Science &amp; Validation
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight text-balance transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Three ways we tested it.
          </h2>
        </div>

        <div>
          {pillars.map((pillar, index) => (
            <Pillar key={pillar.index} pillar={pillar} index={index} />
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/science"
            className="group inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-primary hover:gap-3 transition-all"
          >
            Explore the full science validation
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
