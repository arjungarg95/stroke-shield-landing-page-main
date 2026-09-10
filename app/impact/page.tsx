import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { ContentSection } from "@/components/site/content-section";
import { StatGrid } from "@/components/site/stat-grid";
import { RelatedLinks } from "@/components/site/related-links";
import { Reveal } from "@/components/site/reveal";
import { deviceComparison, futureWork, keyMetrics } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Impact | StrokeShield",
  description:
    "Neuroprotection that scales: $29 per-use prototype cost, 20× faster cooling than helmets, rural equity, and a vision for universal prehospital deployment by 2035.",
};

export default function ImpactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Impact"
        title={
          <>
            Neuroprotection that
            <br />
            <span className="text-muted-foreground">scales to everyone.</span>
          </>
        }
        description="StrokeShield costs a fraction of invasive cooling setups and could ride in every ambulance, including rural routes where transport times run long."
        crumbs={[{ label: "Impact" }]}
      />

      <section id="mission" className="py-20 lg:py-28 border-b border-primary/10 scroll-mt-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-8 h-px bg-primary/50" />
              Our mission: Vision 2035
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight text-balance mb-8">
              The global standard of care, by 2035.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mb-8">
              We want every ambulance to carry StrokeShield. Cooling should start when stroke is
              suspected, not hours later at the hospital. The device is built to be cheap enough
              and simple enough to deploy widely.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                title: "Immediate",
                body: "Cooling starts in the ambulance, during the minutes when neurons are still salvageable.",
              },
              {
                title: "Affordable",
                body: "$29.04 per-use prototype cost enables stocking in every EMS vehicle, not just flagship hospitals.",
              },
              {
                title: "Universal",
                body: "Rural patients hours from stroke centers gain extended reperfusion windows through in-transit neuroprotection.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="glass-navy rounded-sm p-6 lg:p-8 h-full">
                  <h3 className="font-display text-xl mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 border-b border-primary/10 bg-secondary/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <StatGrid stats={keyMetrics.filter((m) => m.value === "$29.04" || m.value === "31.9°C" || m.value === "33.1%")} columns={3} />
        </div>
      </section>

      <ContentSection
        id="comparison"
        eyebrow="Device comparison"
        title="Faster, cheaper, and deployable where it matters."
      >
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-10">
          Device comparisons highlighted StrokeShield&apos;s advantages: a 20.04°C/hr cooling rate
          at $29.04 per use versus 1.0–2.6°C/hr and $50–$2,000 for alternatives. The patch
          exceeded noninvasive benchmarks like helmet cooling, which often fails below 1°C/min due
          to poor conduction through the skull.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-primary/25">
                <th className="text-left py-4 pr-6 font-mono text-xs uppercase tracking-widest text-primary">
                  Device
                </th>
                <th className="text-left py-4 pr-6 font-mono text-xs uppercase tracking-widest text-primary">
                  Cooling rate
                </th>
                <th className="text-left py-4 pr-6 font-mono text-xs uppercase tracking-widest text-primary">
                  Cost
                </th>
                <th className="text-left py-4 pr-6 font-mono text-xs uppercase tracking-widest text-primary">
                  Invasiveness
                </th>
                <th className="text-left py-4 font-mono text-xs uppercase tracking-widest text-primary">
                  Setting
                </th>
              </tr>
            </thead>
            <tbody>
              {deviceComparison.map((row, i) => (
                <tr
                  key={row.device}
                  className={`border-b border-primary/10 ${i === 0 ? "bg-primary/5 font-medium" : ""}`}
                >
                  <td className="py-4 pr-6">{row.device}</td>
                  <td className="py-4 pr-6 text-muted-foreground">{row.coolingRate}</td>
                  <td className="py-4 pr-6 text-muted-foreground">{row.cost}</td>
                  <td className="py-4 pr-6 text-muted-foreground">{row.invasive}</td>
                  <td className="py-4 text-muted-foreground">{row.setting}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection eyebrow="Rural equity" title="Extending the window for everyone, everywhere." dark>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6 text-primary-foreground/80 leading-relaxed text-lg">
            <p>
              For patients living hours from a primary stroke center, transport time is often fatal.
              The penumbra shrinks every minute. Without prehospital intervention, rural patients
              face worse odds no matter how good the hospital is once they arrive.
            </p>
            <p>
              By cooling the carotid in transit, StrokeShield buys time for patients who are
              hours from a stroke center. The device is cheap enough to build at scale outside
              major academic hospitals.
            </p>
          </div>
          <div className="space-y-4">
            {[
              "Designed for EMS deployment, not ICU-only settings",
              "Noninvasive. No catheter team required.",
              "Minimizes skin irritation vs. prior surface cooling devices",
              "Battery miniaturization planned for field autonomy",
              "Patent pending with manufacturing partnership opportunities",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 border border-primary-foreground/15 px-5 py-4"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-foreground/60" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </ContentSection>

      <ContentSection eyebrow="Clinical implications" title="What the data means for stroke care.">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              The patch&apos;s ability to lower arterial temperature by 5.09°C to 31.9°C in 15
              minutes strongly supports rapid, safe cooling with demonstrated neuroprotection —
              offering a viable prehospital tool superior to current noninvasive options.
            </p>
            <p>
              Metabolic suppression averaging 33.1% implies delayed neuronal exhaustion,
              potentially aligning with extended penumbral viability observed in hypothermic cardiac
              arrest cases. Biochemical validation via fluorescence assay links cooling directly to
              mitigated acidosis-induced injury.
            </p>
          </div>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Broader applications may include traumatic brain injury and cardiac arrest, where
              therapeutic hypothermia has established clinical precedent. The integrated validation
              validation combined phantom work, simulation, and biochemical replicates before drawing
              conclusions.
            </p>
          </div>
        </div>
      </ContentSection>

      <ContentSection id="future" eyebrow="Future work" title="The path from bench to bedside.">
        <div className="grid md:grid-cols-2 gap-4">
          {futureWork.map((item, i) => (
            <Reveal key={item} delay={i * 40}>
              <div className="flex items-start gap-3 border border-primary/15 p-5">
                <span className="font-mono text-xs text-primary shrink-0 mt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed">{item}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Button className="mt-10 rounded-full" asChild>
          <Link href="/contact">
            Partner with us
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </ContentSection>

      <RelatedLinks
        links={[
          {
            title: "The Crisis",
            href: "/crisis",
            description: "Why prehospital neuroprotection is the missing standard of care.",
          },
          {
            title: "Research",
            href: "/research",
            description: "Full paper, team, and complete reference list.",
          },
          {
            title: "Contact",
            href: "/contact",
            description: "Partnership inquiries, FAQ, and how to reach the team.",
          },
        ]}
      />
    </PageShell>
  );
}
