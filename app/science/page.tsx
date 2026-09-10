import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { ContentSection } from "@/components/site/content-section";
import { StatGrid } from "@/components/site/stat-grid";
import { RelatedLinks } from "@/components/site/related-links";
import { Reveal } from "@/components/site/reveal";
import { Figure } from "@/components/site/figure";
import { figures } from "@/lib/figures";
import { phantomLayers, keyMetrics } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "The Science | StrokeShield",
  description:
    "Phantom cooling tests, a fluorescence acidosis assay, and Pennes bioheat modeling with CMRO₂ analysis.",
};

export default function SciencePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The Science"
        title={
          <>
            Bench data,
            <br />
            <span className="text-muted-foreground">three ways to test it.</span>
          </>
        }
        description="We validated cooling on a tissue phantom, ran a fluorescein acidosis assay, and checked the results against a 3D Pennes bioheat model with CMRO₂ projections."
        crumbs={[{ label: "The Science" }]}
      />

      <section className="py-16 lg:py-20 border-b border-primary/10 bg-secondary/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <StatGrid stats={keyMetrics.slice(0, 4)} columns={4} />
        </div>
      </section>

      {/* Phantom Testing */}
      <ContentSection
        id="phantom"
        eyebrow="Validation I"
        title="Biomimetic phantom testing"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
            <p>
              We built a multilayer tissue phantom to approximate cervical skin, fat, and muscle.
              The mold measured 15×10×10 cm. Silicone tubing (8 mm OD) at 2.5 cm depth stood in for
              the carotid artery.
            </p>
            <p>
              A pump circulated 37 °C water at 300 mL/min through the tubing. Type K thermocouples
              at the artery, subcutaneous tissue, and skin surface logged temperature every 30 seconds
              for 15 minutes across five trials.
            </p>
            <p>
              With the patch applied, arterial temperature fell from 36.99 °C ± 0.10 °C to 31.90 °C
              ± 0.45 °C. That is a 5.09 °C drop into the therapeutic range within 15 minutes. Trial
              variation stayed under 5%.
            </p>
          </div>
          <Figure
            src={figures.phantomSetup.src}
            alt={figures.phantomSetup.alt}
            label={figures.phantomSetup.label}
            caption={figures.phantomSetup.caption}
          />
        </div>
        <div className="mt-12 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="overflow-x-auto border border-primary/15">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-primary/15 bg-primary/5">
                    <th className="text-left p-4 font-mono text-xs uppercase tracking-widest text-primary">
                      Layer
                    </th>
                    <th className="text-left p-4 font-mono text-xs uppercase tracking-widest text-primary">
                      Composition
                    </th>
                    <th className="text-left p-4 font-mono text-xs uppercase tracking-widest text-primary">
                      15 min temp
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {phantomLayers.map((row) => (
                    <tr key={row.layer} className="border-b border-primary/10">
                      <td className="p-4 font-medium">{row.layer}</td>
                      <td className="p-4 text-muted-foreground">{row.composition}</td>
                      <td className="p-4 font-mono text-primary">{row.tempEnd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 content-start">
              {[
                { label: "Shock phase (0–3 min)", value: "0.358°C/min" },
                { label: "Therapeutic (3–15 min)", value: "0.339°C/min" },
                { label: "Overall rate", value: "0.334°C/min" },
                { label: "Arterial k constant", value: "0.11 min⁻¹" },
              ].map((stat) => (
                <div key={stat.label} className="border border-primary/15 p-4">
                  <div className="font-mono text-lg text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
          </div>
        </div>
      </ContentSection>

      <ContentSection
        id="assay"
        eyebrow="Validation II"
        title="Fluorescence-based acidosis assay"
        dark
      >
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Figure
            src={figures.biochemicalValidation.src}
            alt={figures.biochemicalValidation.alt}
            label={figures.biochemicalValidation.label}
            caption={figures.biochemicalValidation.caption}
            className="[&_img]:bg-white"
          />
          <div className="space-y-6">
            <div className="space-y-6 text-primary-foreground/80 leading-relaxed text-lg">
              <p>
                We used 0.01% pH-sensitive fluorescein in buffer at pH 6.5 to mimic ischemic
                acidosis. One set of samples sat at 37 °C; another at 32 °C, both held to ±1 °C.
              </p>
              <p>
                Fluorescence was read at 0, 10, 20, 30, 40, 50, 60, 90, and 120 minutes on a
                fluorometer at 490 nm. Each time point was run in triplicate (CV under 8%).
              </p>
              <p>
                Normothermic samples faded faster: 0.353 ± 0.018 down to 0.064 ± 0.009 by 120
                minutes. Hypothermic samples held more signal: 0.284 ± 0.014 to 0.089 ± 0.011,
                about 25% better retention at 32 °C.
              </p>
            </div>
            <div className="border border-primary-foreground/20 p-6 lg:p-8">
              <div className="font-mono text-xs uppercase tracking-widest text-primary-foreground/50 mb-4">
                Decay rate constants
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-display">k = 0.012</div>
                  <div className="text-sm text-primary-foreground/60 mt-1">32 °C hypothermia</div>
                  <div className="text-xs font-mono text-primary-foreground/40 mt-1">R² = 0.995</div>
                </div>
                <div>
                  <div className="text-3xl font-display">k = 0.015</div>
                  <div className="text-sm text-primary-foreground/60 mt-1">37 °C normothermia</div>
                  <div className="text-xs font-mono text-primary-foreground/40 mt-1">R² = 0.993</div>
                </div>
              </div>
              <p className="mt-6 text-sm text-primary-foreground/70">
                Exponential fits beat linear ones (F-test p &lt; 0.05). The rate difference was
                significant by t-test (p = 0.03).
              </p>
            </div>
          </div>
        </div>
      </ContentSection>

      {/* Bioheat Modeling */}
      <ContentSection
        id="bioheat"
        eyebrow="Validation III"
        title="3D Pennes bioheat transfer and CMRO₂ modeling"
      >
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
            <h3 className="text-xl font-display text-foreground">Computational heat transfer</h3>
            <p>
              Heat transfer simulations employed a 3D cylindrical Pennes bioheat model in Python
              with NumPy and SciPy. The domain was discretized (nr=40 radial, ntheta=60 angular,
              nz=5 axial) with layered conductivities: fat 0.21 W/m·K, muscle 0.49 W/m·K.
            </p>
            <p>
              Blood perfusion included vasoconstriction adjustment (ω = ω₀ · e^(-βΔT)) and
              metabolic heat Qmet = 3681 W/m³. Boundary conditions fixed the patch surface at
              15°C and far-field at 37°C, solved implicitly over 15 minutes at 10-second steps.
              Simulations reproduced experimental profiles within 5% error at 3 cm depth.
            </p>
            <h3 className="text-xl font-display text-foreground">Cerebral metabolic suppression</h3>
            <p>
              CMRO₂ suppression was modeled using measured arterial temperatures across four
              frameworks: linear (1 − 0.06ΔT), static Q₁₀=2.2, dynamic Q₁₀=2.2 + 0.05ΔT, and
              Arrhenius (Ea=62 kJ/mol). All normalized to 100% at 37°C.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { model: "Linear", suppression: "28.4%" },
              { model: "Static Q₁₀ (2.2)", suppression: "31.2%" },
              { model: "Dynamic Q₁₀", suppression: "34.8%" },
              { model: "Arrhenius", suppression: "38.0%" },
            ].map((row) => (
              <div
                key={row.model}
                className="flex items-center justify-between border border-primary/15 p-5"
              >
                <span className="font-medium">{row.model}</span>
                <span className="font-mono text-primary text-lg">{row.suppression}</span>
              </div>
            ))}
            <div className="bg-primary text-primary-foreground p-6 lg:p-8 relative overflow-hidden">
              <div className="absolute inset-0 aura-navy-deep opacity-40 pointer-events-none" />
              <div className="relative">
                <div className="text-4xl font-display">33.1% ± 3.9%</div>
                <div className="text-sm text-primary-foreground/70 mt-2">
                  Average CMRO₂ suppression across all modeling frameworks
                </div>
                <p className="text-sm text-primary-foreground/60 mt-4 leading-relaxed">
                  Dynamic Q₁₀ favored for incorporating adaptive physiology. Implies delayed
                  neuronal exhaustion and extended penumbral viability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection eyebrow="Statistics" title="How we analyzed the data.">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Newton&apos;s law of cooling fits produced rate constants with R² ≥ 0.99 for all tissue
              layers. Paired t-tests between layers confirmed significant rate differences (p &lt;
              0.01), validating depth-dependent cooling dynamics.
            </p>
            <p>
              One trial with minor sensor drift was excluded via Grubbs&apos; test (α = 0.05).
              Standard deviations decreased over time, suggesting thermal stabilization.
            </p>
          </div>
          <div className="space-y-3">
            {[
              "n = 5 independent phantom trials",
              "Triplicate fluorescence measurements per time point",
              "Exponential decay preferred over linear (F-test p < 0.05)",
              "Simulation within 5% of experimental at 3 cm depth",
              "Sensor accuracy ±0.5°C; bath variability ±1°C",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
        <Button className="mt-10 rounded-full" asChild>
          <Link href="/research">
            Read the full research paper
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </ContentSection>

      <RelatedLinks
        links={[
          {
            title: "Technology",
            href: "/technology",
            description: "Hardware design, assembly, and engineering notebook insights.",
          },
          {
            title: "Impact",
            href: "/impact#comparison",
            description: "How StrokeShield compares to existing cooling devices.",
          },
          {
            title: "Research",
            href: "/research",
            description: "Complete paper with discussion, limitations, and references.",
          },
        ]}
      />
    </PageShell>
  );
}
