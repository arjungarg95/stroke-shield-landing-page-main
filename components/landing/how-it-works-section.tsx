"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Cpu, Fan, Layers, Zap, Snowflake, ArrowRight } from "lucide-react";

const stack = [
  {
    label: "Cold Plate",
    title: "Aluminum Cold Plate",
    spec: "Bio-interface",
    icon: Snowflake,
    description:
      "The skin-facing layer. A polished aluminum plate conforms to the neck and conducts heat away from the tissue directly above the carotid artery.",
  },
  {
    label: "Peltier",
    title: "Thermoelectric Module",
    spec: "TEC1-12706",
    icon: Zap,
    description:
      "A solid-state Peltier junction moves heat from the cold plate to the heat sink. No refrigerants and no moving parts at the skin interface.",
  },
  {
    label: "Heat Sink",
    title: "Aluminum 6061 Heat Sink",
    spec: "Thermal mass",
    icon: Layers,
    description:
      "Machined 6061 alloy absorbs and spreads the rejected heat from the hot side of the Peltier module across a high surface area for dissipation.",
  },
  {
    label: "Cooling Fan",
    title: "40mm Cooling Fan",
    spec: "Active dissipation",
    icon: Fan,
    description:
      "Forced-air convection exhausts heat from the sink, preventing thermal saturation so the cold side can keep pulling temperature down.",
  },
  {
    label: "Controller",
    title: "Arduino Nano",
    spec: "Microcontroller",
    icon: Cpu,
    description:
      "The on-board brain. It reads thermal feedback and drives the Peltier module through a precisely modulated control loop.",
  },
];

export function HowItWorksSection() {
  const [active, setActive] = useState(0);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % stack.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="technology"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-primary text-primary-foreground overflow-hidden"
    >
      <div className="absolute inset-0 aura-navy-deep opacity-40 pointer-events-none" />
      {/* Diagonal pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 40px, currentColor 40px, currentColor 41px)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-24 max-w-3xl">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-brand-accent mb-6">
            <span className="w-8 h-px bg-brand-accent/50" />
            The Hardware
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight text-balance transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            An engineered cooling stack,
            <br />
            <span className="text-primary-foreground/50">deconstructed.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Exploded visual */}
          <div className="lg:sticky lg:top-32 self-start order-2 lg:order-1">
            <div className="flex flex-col gap-3" role="presentation">
              {stack.map((layer, index) => {
                const Icon = layer.icon;
                const isOn = active === index;
                return (
                  <button
                    key={layer.title}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Highlight ${layer.title}`}
                    className={`relative flex items-center gap-4 border px-5 py-5 text-left transition-all duration-500 ${
                      isOn
                        ? "border-brand-accent bg-brand-accent/10 translate-x-3"
                        : "border-primary-foreground/15 hover:border-primary-foreground/40"
                    }`}
                    style={{ marginLeft: `${index * 8}px` }}
                  >
                    <div
                      className={`shrink-0 w-10 h-10 flex items-center justify-center border transition-colors duration-300 ${
                        isOn ? "bg-brand-accent text-primary-foreground border-brand-accent" : "border-primary-foreground/30"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-primary-foreground/50">
                        Layer {String(stack.length - index).padStart(2, "0")}
                      </div>
                      <div className="text-lg font-display">{layer.title}</div>
                    </div>
                    {isOn && <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active detail */}
          <div className="order-1 lg:order-2">
            <div className="border border-primary-foreground/15 p-8 lg:p-10 min-h-[280px] flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-primary-foreground/40 uppercase tracking-widest">
                  {stack[active].spec}
                </span>
                <span className="font-mono text-xs text-primary-foreground/40">
                  {String(active + 1).padStart(2, "0")} / {String(stack.length).padStart(2, "0")}
                </span>
              </div>
              <h3 key={stack[active].title} className="text-3xl lg:text-4xl font-display mb-4 animate-char-in">
                {stack[active].title}
              </h3>
              <p className="text-lg text-primary-foreground/70 leading-relaxed">
                {stack[active].description}
              </p>
            </div>

            {/* PWM highlight box */}
            <div className="mt-6 relative overflow-hidden border border-brand-accent/40 bg-brand-accent/[0.06] p-8 lg:p-10">
              <div className="absolute inset-0 aura-navy-deep opacity-40 pointer-events-none" />
              <div className="relative flex items-center gap-3 mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-brand-accent">
                  The Brains
                </span>
                <span className="px-2 py-0.5 border border-brand-accent/50 text-brand-accent font-mono text-[10px] tracking-widest">
                  PWM
                </span>
              </div>
              <h3 className="text-2xl lg:text-3xl font-display mb-4">
                Pulse Width Modulation
              </h3>
              <p className="text-primary-foreground/70 leading-relaxed">
                We avoided hard on/off switching to reduce thermal shock on the ceramic Peltier
                junctions. PWM through a logic-level N-channel MOSFET ramps power gradually and
                gives finer temperature control.
              </p>
              {/* PWM waveform accent */}
              <svg
                viewBox="0 0 320 40"
                className="relative mt-6 w-full h-10 text-brand-accent"
                aria-hidden="true"
              >
                <path
                  d="M0 30 H20 V12 H40 V30 H70 V12 H90 V30 H130 V12 H150 V30 H200 V12 H225 V30 H280 V12 H300 V30 H320"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/technology"
            className="group inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-brand-accent hover:gap-3 transition-all"
          >
            Full technology breakdown &amp; assembly guide
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
