import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { ContentSection } from "@/components/site/content-section";
import { RelatedLinks } from "@/components/site/related-links";
import { Reveal } from "@/components/site/reveal";
import { Figure } from "@/components/site/figure";
import { figures } from "@/lib/figures";
import { thermalStack } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Fan, Layers, Snowflake, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Technology | StrokeShield",
  description:
    "The thermoelectric cooling stack: Peltier modules, aluminum thermal interfaces, PWM control, and a 3D-printed enclosure for prehospital carotid hypothermia.",
};

const icons = [Snowflake, Zap, Layers, Fan, Cpu];

const assemblyPhases = [
  {
    phase: "Phase 1: CAD design",
    steps: [
      "Measure all components with calipers (Peltier, cold plate, heat sink, fan, Arduino, MOSFET)",
      "Create block models for each component in OnShape CAD",
      "Design enclosure with bottom opening for flush cold plate, top fan intake, side heat exhaust vents",
      "Add internal mounts for thermal stack and electronics bay with power/USB exit",
      "Export enclosure as .stl for 3D printing",
    ],
  },
  {
    phase: "Phase 2: Mechanical assembly",
    steps: [
      "3D print PLA enclosure; remove supports and clean all metal surfaces with isopropyl alcohol",
      "Apply thin Arctic Silver 5 thermal paste at cold plate ↔ Peltier and Peltier ↔ heat sink interfaces",
      "Stack: cold plate → Peltier → heat sink; clamp tightly for optimal contact",
      "Insulate cold plate edges with foam/neoprene to limit condensation",
      "Mount fan on heat sink aligned to exhaust vents; secure Arduino and MOSFET in electronics bay",
    ],
  },
  {
    phase: "Phase 3: Electrical wiring",
    steps: [
      "Fan (+/−) directly to 12V supply (continuous operation)",
      "12V (+) → Peltier (+) → MOSFET Drain → MOSFET Source → Ground",
      "Arduino Pin 9 → MOSFET Gate; common ground between Arduino and MOSFET",
      "Arduino powered separately via USB; Peltier and fan on dedicated 12V ≥6A supply",
      "Inline fuses, insulated wires, Kapton tape; all high-current paths bypass microcontroller",
    ],
  },
];

const engineeringInsights = [
  {
    title: "Heat rejection is the bottleneck",
    body: "A Peltier module is a heat pump, not a cold generator. Without efficient hot-side rejection, transported energy accumulates and destroys the temperature gradient. Forced-air convection on the heat sink was essential.",
  },
  {
    title: "Power electronics, not digital I/O",
    body: "The Peltier pulls about 4 to 5 A, far beyond what an Arduino pin can supply. An IRLZ44N logic-level MOSFET in low-side switching keeps the microcontroller off the high-current path.",
  },
  {
    title: "Interface resistance dominates",
    body: "Microscopic surface voids trap insulating air layers. Thermal paste plus uniform compressive force across the stack (cold plate → Peltier → heat sink) was integral to performance.",
  },
  {
    title: "PWM protects the junctions",
    body: "Binary on/off switching subjects ceramic Peltier junctions to thermal shock. PWM modulation softens transient gradients, extending module lifespan and enabling finer temperature regulation.",
  },
  {
    title: "Aluminum 6061 over copper",
    body: "Copper offers superior conductivity (~400 vs 167 W/m·K) but higher mass, machining cost, and mounting complexity. Aluminum 6061 balanced thermal performance with manufacturability.",
  },
];

export default function TechnologyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Technology"
        title={
          <>
            An engineered cooling stack,
            <br />
            <span className="text-muted-foreground">built for the neck.</span>
          </>
        }
        description="A compact thermoelectric assembly built around a 40 mm Peltier module, machined aluminum interfaces, active heat rejection, and Arduino PWM control inside a vented 3D-printed enclosure."
        crumbs={[{ label: "Technology" }]}
      />

      <ContentSection eyebrow="Thermal stack" title="Five layers, one job: cool the carotid fast.">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-3">
          {thermalStack.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.layer} delay={i * 60}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 border border-primary/15 bg-card p-6 lg:p-8 hover:border-primary/35 transition-colors">
                  <div className="flex items-center gap-4 sm:w-64 shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center border border-primary/25 bg-primary/5 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Layer {String(thermalStack.length - i).padStart(2, "0")}
                      </div>
                      <div className="font-display text-lg">{item.layer}</div>
                    </div>
                  </div>
                  <div className="sm:flex-1">
                    <div className="text-sm font-mono text-primary mb-1">{item.component}</div>
                    <p className="text-muted-foreground leading-relaxed">{item.role}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
          </div>
          <div className="space-y-6">
            <Figure
              src={figures.insideBuild.src}
              alt={figures.insideBuild.alt}
              label={figures.insideBuild.label}
              caption={figures.insideBuild.caption}
            />
            <div className="border border-primary/15 bg-card p-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                The first prototype was packaged as a compact wearable assembly that keeps the
                cold plate close to the carotid corridor while preserving a discrete, field-ready
                form factor for prehospital use.
              </p>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection eyebrow="Control system" title="PWM feedback instead of hard on/off switching." dark>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-primary-foreground/80 leading-relaxed text-lg">
            <p>
              The Arduino Nano reads DS18B20 temperature feedback from the cold plate and drives
              the Peltier through an IRLZ44N MOSFET with pulse-width modulation. The system holds
              cold-plate temperatures between 15 and 17 °C: cold enough to cool tissue, warm enough
              to avoid frostbite.
            </p>
            <p>
              The 40 mm fan runs continuously from the 12 V rail so the heat sink does not saturate.
              Without active rejection, heat builds on the hot side and the cold plate warms back up.
              That was the first failure mode we hit on the bench.
            </p>
            <div className="space-y-3 font-mono text-sm pt-2">
              {[
                { label: "Peltier module", value: "TEC1-12706 (6A @ 12V)" },
                { label: "Cold plate", value: "Aluminum 45×45×2 mm" },
                { label: "Sensor", value: "DS18B20 + MAX6675 amplifiers" },
                { label: "Switching", value: "IRLZ44N N-channel MOSFET" },
                { label: "Control", value: "PWM via Arduino Pin 9" },
                { label: "Power", value: "12V 6A dedicated supply" },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between border-b border-primary-foreground/15 pb-3"
                >
                  <span className="text-primary-foreground/50">{spec.label}</span>
                  <span className="text-primary-foreground">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
          <Figure
            src={figures.wiringDiagram.src}
            alt={figures.wiringDiagram.alt}
            label={figures.wiringDiagram.label}
            caption={figures.wiringDiagram.caption}
            className="[&_img]:bg-white"
          />
        </div>
      </ContentSection>

      <ContentSection eyebrow="Fabrication" title="From CAD file to working prototype.">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
          <Figure
            src={figures.finalEnclosure.src}
            alt={figures.finalEnclosure.alt}
            label={figures.finalEnclosure.label}
            caption={figures.finalEnclosure.caption}
          />
          <p className="text-lg text-muted-foreground leading-relaxed lg:pt-8">
            The enclosure was printed in PLA with vents for airflow, internal mounts for the thermal
            stack, and a channel for power and sensor leads. Assembly followed a fixed order: clean
            surfaces, apply thermal paste, compress the stack, wire the fan and Peltier, then close
            the housing.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {assemblyPhases.map((phase, i) => (
            <Reveal key={phase.phase} delay={i * 80}>
              <div className="border border-primary/15 p-6 lg:p-8 h-full">
                <div className="font-mono text-xs text-primary uppercase tracking-widest mb-4">
                  {phase.phase}
                </div>
                <ol className="space-y-3">
                  {phase.steps.map((step, j) => (
                    <li key={step} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="font-mono text-primary/60 shrink-0">{j + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          ))}
        </div>
      </ContentSection>

      <ContentSection eyebrow="Engineering notebook" title="Lessons from the bench.">
        <div className="grid md:grid-cols-2 gap-6">
          {engineeringInsights.map((insight, i) => (
            <Reveal key={insight.title} delay={i * 60}>
              <div className="glass-navy rounded-sm p-6 lg:p-8 h-full">
                <h3 className="font-display text-xl mb-3">{insight.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{insight.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </ContentSection>

      <ContentSection eyebrow="Safety" title="Designed for patient and operator protection.">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            "Cold-plate temperature capped at 15–17°C via sensor feedback",
            "Foam/neoprene edge insulation prevents condensation ingress",
            "Inline fuses on all high-current power paths",
            "Kapton tape around edges to contain moisture",
            "Electrical work performed power-off; overheating tested pre-integration",
            "Conformal coating planned for humidity-driven degradation prevention",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 border border-primary/15 p-5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span className="text-sm leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button className="rounded-full" asChild>
            <Link href="/science">
              See validation results
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </ContentSection>

      <RelatedLinks
        links={[
          {
            title: "The Science",
            href: "/science",
            description: "Phantom testing, fluorescence assays, and computational bioheat modeling.",
          },
          {
            title: "Research Paper",
            href: "/research",
            description: "Full methodology, results, statistical analysis, and references.",
          },
          {
            title: "Impact",
            href: "/impact",
            description: "Device comparison, cost analysis, and deployment vision.",
          },
        ]}
      />
    </PageShell>
  );
}
