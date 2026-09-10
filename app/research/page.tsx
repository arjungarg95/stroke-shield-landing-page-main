import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { ContentSection } from "@/components/site/content-section";
import { RelatedLinks } from "@/components/site/related-links";
import { Reveal } from "@/components/site/reveal";
import { Figure } from "@/components/site/figure";
import { figures } from "@/lib/figures";
import { references, team } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Research | StrokeShield",
  description:
    "Full research paper: A Noninvasive Thermoelectric Neck Patch for Targeted Carotid Artery Neuroprotection via Hypothermia in Acute Ischemic Stroke.",
};

export default function ResearchPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Research"
        title={
          <>
            Peer-reviewed science,
            <br />
            <span className="text-muted-foreground">from the bench to the paper.</span>
          </>
        }
        description="StrokeShield: A Noninvasive Thermoelectric Neck Patch for Targeted Carotid Artery Neuroprotection via Hypothermia in Acute Ischemic Stroke. By Arjun Garg and Srishanth Ravi, Thomas Jefferson High School for Science and Technology."
        crumbs={[{ label: "Research" }]}
      />

      <ContentSection eyebrow="Abstract" title="Summary of findings.">
        <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-6">
          <p>
            Ischemic stroke can cause irreversible brain damage within minutes due to rapid
            metabolic failure and excitotoxic injury, yet current hypothermia-based neuroprotection
            methods are invasive, slow, or impractical in prehospital settings. This project
            investigated whether a portable, noninvasive thermoelectric neck patch could rapidly and
            safely induce targeted carotid artery cooling sufficient for neuroprotective
            hypothermia.
          </p>
          <p>
            A Peltier-based cooling patch was designed, constructed, and tested on a biomimetic
            phantom model simulating skin, subcutaneous tissue, muscle tissue, and a perfused
            carotid artery at physiological flow. Patch application reduced arterial temperature to
            31.9°C in 15 minutes (cooling rate of 0.334°C/min), demonstrating superior cooling at
            clinically relevant depths.
          </p>
          <p>
            A biochemical fluorescence stroke-simulation assay using pH- and temperature-sensitive
            fluorescein validated hypothermia&apos;s protective effects: hypothermia at 32°C
            significantly slowed fluorescence decay compared to 37°C. Heat transfer modeling using
            Pennes&apos; bioheat equation mirrored experimental findings; cerebral metabolic rate
            modeling showed 33.1% metabolic reduction. Collectively, these findings demonstrate the
            feasibility of rapid, selective carotid cooling and support hypothermia&apos;s
            protective biochemical effects.
          </p>
        </div>
      </ContentSection>

      <ContentSection eyebrow="Hypothesis" title="Engineering and biological claims tested." dark>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="border border-primary-foreground/15 p-6 lg:p-8">
            <div className="font-mono text-xs uppercase tracking-widest text-primary-foreground/50 mb-4">
              Primary engineering claim
            </div>
            <p className="text-primary-foreground/85 leading-relaxed">
              A thermoelectric (Peltier) patch over the carotid artery can lower arterial
              temperature from 37°C to ≤34°C within minutes while maintaining safe skin
              temperatures. The patch would reduce simulated arterial temperature by at least 3°C
              within 15 minutes at depths of 2–3 cm.
            </p>
            <div className="mt-4 text-sm font-mono text-primary-foreground/60">
              Result: 5.09 °C drop to 31.9 °C. Hypothesis supported.
            </div>
          </div>
          <div className="border border-primary-foreground/15 p-6 lg:p-8">
            <div className="font-mono text-xs uppercase tracking-widest text-primary-foreground/50 mb-4">
              Secondary biological claim
            </div>
            <p className="text-primary-foreground/85 leading-relaxed">
              Hypothermia (32–34°C) reduces biochemical damage in stroke-like conditions, shown by
              higher fluorescence retention in a controlled acidosis-based assay versus normothermia
              (37°C). Hypothermia would slow fluorescence decay by 20% or more.
            </p>
            <div className="mt-4 text-sm font-mono text-primary-foreground/60">
              Result: 25% retention improvement. Hypothesis supported.
            </div>
          </div>
        </div>
      </ContentSection>

      <ContentSection eyebrow="Methodology" title="Materials, phantom, assay, and modeling.">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl mb-3">Device fabrication</h3>
              <p className="text-muted-foreground leading-relaxed">
                Designed in OnShape CAD with a 40 mm Peltier module (TEC1-12706), aluminum cold
                plate, heat sink with 40 mm fan, and Arduino Nano microcontroller. Enclosure
                3D-printed in PLA with thermal venting. Arctic Silver 5 thermal paste between all
                interfaces. DS18B20 feedback maintains 15 to 17 °C on the cold plate.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl mb-3">Phantom construction</h3>
              <p className="text-muted-foreground leading-relaxed">
                15×10×10 cm acrylic mold with muscle (4% agar, 8% gelatin), fat (2% agar, 10%
                gelatin, 3% silicone oil), and skin (3% agar, 5% gelatin, 1% silicone oil) layers.
                Silicone tubing (8 mm OD) at 2.5 cm depth. Perfusion at 300 mL/min, 37 °C. Type K
                thermocouples at arterial, subcutaneous, and skin depths.
              </p>
            </div>
          </div>
          <Figure
            src={figures.finalCad.src}
            alt={figures.finalCad.alt}
            label={figures.finalCad.label}
            caption={figures.finalCad.caption}
          />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl mb-3">Fluorescence assay</h3>
              <p className="text-muted-foreground leading-relaxed">
                0.01% pH-sensitive fluorescein in pH 6.5 buffer simulating ischemic acidosis.
                Samples at 37°C or 32°C (±1°C). Fluorescence at 490nm over 120 minutes. Exponential
                decay fitting with F-test and t-test validation.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl mb-3">Computational modeling</h3>
              <p className="text-muted-foreground leading-relaxed">
                3D cylindrical Pennes bioheat model (nr=40, ntheta=60, nz=5). Layered conductivities,
                vasoconstriction-adjusted perfusion, metabolic heat generation. CMRO₂ modeled via
                linear, Q₁₀, dynamic Q₁₀, and Arrhenius frameworks.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button variant="outline" className="rounded-full" asChild>
            <Link href="/science#phantom">Phantom testing details</Link>
          </Button>
          <Button variant="outline" className="rounded-full" asChild>
            <Link href="/science#assay">Acidosis assay details</Link>
          </Button>
          <Button variant="outline" className="rounded-full" asChild>
            <Link href="/science#bioheat">Bioheat modeling details</Link>
          </Button>
          <Button variant="outline" className="rounded-full" asChild>
            <Link href="/technology">Hardware &amp; assembly</Link>
          </Button>
        </div>
      </ContentSection>

      <ContentSection eyebrow="Discussion" title="Strengths, limitations, and conclusions.">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <h3 className="text-xl font-display text-foreground">Strengths</h3>
            <ul className="space-y-2">
              {[
                "Integrated validation: phantom realism, simulation verification, biochemical replicates",
                "High repeatability across n=5 trials (<5% deviation)",
                "Statistical power via triplicate assay measurements (CV <8%)",
                "Cost and performance advantage over existing devices",
                "Low-cost, noninvasive approach with faster targeted cooling",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary mt-1">+</span>
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="text-xl font-display text-foreground">Limitations</h3>
            <ul className="space-y-2">
              {[
                "Phantom static properties vs. dynamic human vasoconstriction",
                "Assay focuses on pH alone, not multifaceted stroke mechanisms",
                "Small-scale bench testing; human trials not yet conducted",
                "Cooling efficacy may vary with neck anatomy and blood flow",
                "Power source limits continuous long-term cooling without recharging",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-muted-foreground mt-1">−</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Reveal>
            <div className="bg-primary text-primary-foreground p-8 lg:p-10 relative overflow-hidden h-full">
              <div className="absolute inset-0 aura-navy-deep opacity-40 pointer-events-none" />
              <div className="relative">
                <div className="font-mono text-xs uppercase tracking-widest text-primary-foreground/50 mb-4">
                  Conclusion
                </div>
                <p className="text-xl font-display leading-snug mb-6">
                  The data supported both hypotheses: the patch cools quickly and safely, and
                  hypothermia slows biochemical injury in our assay. Next step is animal-model
                  work.
                </p>
                <p className="text-primary-foreground/75 leading-relaxed text-sm">
                  Next research should validate in animal models, measuring outcomes like infarct
                  size. Future iterations could integrate pulsatile flow pumps and expand assays to
                  multi-marker panels.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </ContentSection>

      <ContentSection id="team" eyebrow="Research team" title="The people behind StrokeShield.">
        <div className="grid md:grid-cols-2 gap-6">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 80}>
              <div className="glass-navy rounded-sm p-8 lg:p-10 h-full">
                <h3 className="text-2xl font-display">{member.name}</h3>
                <p className="text-primary font-mono text-sm mt-1">{member.role}</p>
                <p className="text-muted-foreground text-sm mt-3">{member.affiliation}</p>
                <p className="text-muted-foreground leading-relaxed mt-4">{member.focus}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </ContentSection>

      <ContentSection id="references" eyebrow="References" title="Key literature cited.">
        <div className="space-y-4">
          {references.map((ref, i) => (
            <div
              key={`${ref.authors}-${ref.year}`}
              className="flex gap-4 border-b border-primary/10 pb-4 text-sm"
            >
              <span className="font-mono text-primary/60 shrink-0 w-8">[{i + 1}]</span>
              <div>
                <span className="font-medium">{ref.authors}</span>
                <span className="text-muted-foreground"> ({ref.year}). </span>
                <span className="italic">{ref.title}.</span>
                <span className="text-muted-foreground"> {ref.journal}.</span>
                {ref.doi !== "—" && (
                  <span className="text-muted-foreground text-xs block mt-1 font-mono">
                    doi:{ref.doi}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </ContentSection>

      <RelatedLinks
        links={[
          {
            title: "The Science",
            href: "/science",
            description: "Detailed breakdown of all three validation pillars.",
          },
          {
            title: "Technology",
            href: "/technology",
            description: "Engineering design, assembly, and control system.",
          },
          {
            title: "Contact",
            href: "/contact",
            description: "Research collaboration and partnership inquiries.",
          },
        ]}
      />
    </PageShell>
  );
}
