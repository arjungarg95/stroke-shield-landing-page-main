import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { ContentSection } from "@/components/site/content-section";
import { StatGrid } from "@/components/site/stat-grid";
import { RelatedLinks } from "@/components/site/related-links";
import { Reveal } from "@/components/site/reveal";
import { coolingMethods } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "The Ischemic Crisis | StrokeShield",
  description:
    "Why every minute of untreated ischemic stroke destroys neurons, and why prehospital neuroprotection is still missing.",
};

export default function CrisisPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The Crisis"
        title={
          <>
            Every second in transit,
            <br />
            <span className="text-muted-foreground">the brain is dying.</span>
          </>
        }
        description="Acute ischemic stroke cuts off blood flow and starts a chain reaction of metabolic failure. The ischemic penumbra, the tissue still worth saving, breaks down within minutes. That often happens long before the patient reaches a stroke center."
        crumbs={[{ label: "The Crisis" }]}
      />

      <ContentSection eyebrow="Quantified urgency" title="Time is brain.">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Research by Saver (2006) quantified what clinicians have long understood: untreated
              ischemia destroys approximately{" "}
              <strong className="text-foreground font-medium">1.9 million neurons per minute</strong>.
              Each passing minute correlates with poorer neurological outcomes as the ischemic
              penumbra, the viable tissue around the core infarct, deteriorates quickly.
            </p>
            <p>
              When blood flow stops, neurons deplete ATP within seconds. Ion pump failure leads to
              excitotoxic glutamate release, calcium influx, and inflammatory cascades that
              exacerbate irreversible tissue loss (Majumder, 2024; Amaral-Silva &amp; Santin, 2024).
            </p>
            <p>
              Thrombectomy and tPA can restore flow, but only if neurons are still alive when
              the patient arrives.
            </p>
          </div>
          <StatGrid
            stats={[
              {
                value: "1.9M",
                label: "Neurons lost per minute",
                detail: "Untreated ischemic stroke (Saver, 2006)",
              },
              {
                value: "80%",
                label: "Cerebral blood via carotids",
                detail: "Direct route for selective cooling (Konstas et al., 2009)",
              },
              {
                value: "32–34°C",
                label: "Therapeutic hypothermia range",
                detail: "Proven neuroprotection in cardiac arrest survivors",
              },
            ]}
          />
        </div>
      </ContentSection>

      <ContentSection
        eyebrow="Pathophysiology"
        title="Why hypothermia works, and why timing matters."
        dark
      >
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6 text-primary-foreground/80 leading-relaxed text-lg">
            <p>
              Therapeutic hypothermia slows enzymatic reactions, reduces oxygen demand, and curbs
              damaging pathways including apoptosis, excitotoxicity, and inflammation (Yenari &amp;
              Han, 2012). Clinical studies demonstrate that cooling to 32–34°C improves
              neurological recovery by preserving metabolic integrity during reperfusion.
            </p>
            <p>
              The carotid arteries offer a logical intervention point: they supply the majority of
              cerebral blood, allowing cooled blood to reach ischemic areas directly without
              whole-body effects. Targeted carotid cooling can achieve neuroprotective temperatures
              at the source, before that blood reaches injured tissue.
            </p>
          </div>
          <div className="space-y-4">
            {[
              "Slows ATP depletion and ion pump failure",
              "Reduces excitotoxic glutamate release",
              "Suppresses inflammatory and apoptotic cascades",
              "Extends penumbral viability during transport",
              "Preserves metabolic integrity for reperfusion",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 border border-primary-foreground/15 px-5 py-4"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-foreground/60" />
                <span className="text-primary-foreground/90">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </ContentSection>

      <ContentSection eyebrow="Current limitations" title="Why existing cooling methods fail in transit.">
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-10">
          Applying hypothermia in prehospital stroke care remains challenging because time is
          critical and available methods each carry fundamental trade-offs that make them
          impractical for EMS deployment.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-left py-4 pr-6 font-mono text-xs uppercase tracking-widest text-primary">
                  Method
                </th>
                <th className="text-left py-4 pr-6 font-mono text-xs uppercase tracking-widest text-primary">
                  Speed
                </th>
                <th className="text-left py-4 pr-6 font-mono text-xs uppercase tracking-widest text-primary">
                  Setting
                </th>
                <th className="text-left py-4 font-mono text-xs uppercase tracking-widest text-primary">
                  Key drawback
                </th>
              </tr>
            </thead>
            <tbody>
              {coolingMethods.map((row) => (
                <tr key={row.method} className="border-b border-primary/10">
                  <td className="py-4 pr-6 font-medium">{row.method}</td>
                  <td className="py-4 pr-6 text-muted-foreground">{row.speed}</td>
                  <td className="py-4 pr-6 text-muted-foreground">{row.setting}</td>
                  <td className="py-4 text-muted-foreground">{row.drawbacks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection eyebrow="The gap" title="The prehospital blind spot.">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
            <h3 className="text-2xl font-display text-foreground">The Skull Thermal Barrier</h3>
            <p>
              Traditional cooling helmets fail because bone insulates the brain. Surface cooling is
              too slow and triggers violent shivering, which actively rewarms the patient
              (Polderman, 2009). Wang et al. (2004) demonstrated that helmet-based approaches
              struggle to achieve rapid deep-brain cooling due to scalp blood flow and skull
              insulation.
            </p>
            <h3 className="text-2xl font-display text-foreground">Invasion vs. Speed</h3>
            <p>
              Intravascular cooling catheters achieve faster rates but require hospital expertise,
              carry infection risks, and are far too invasive for ambulance deployment (Lyden et
              al., 2005; Choi &amp; Marshall, 2016). The result is a critical blind spot: there is{" "}
              <strong className="text-foreground">zero standard of care</strong> for
              neuroprotective cooling in transit.
            </p>
          </div>
          <Reveal>
            <div className="bg-primary text-primary-foreground p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute inset-0 aura-navy-deep opacity-40 pointer-events-none" />
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-widest text-primary-foreground/60 mb-6">
                  The opportunity
                </p>
                <p className="text-2xl lg:text-3xl font-display leading-tight mb-6">
                  A portable, noninvasive thermoelectric patch applied to the neck could rapidly
                  cool carotid blood to therapeutic levels in the back of an ambulance.
                </p>
                <p className="text-primary-foreground/75 leading-relaxed">
                  This is the problem StrokeShield was engineered to solve: closing the
                  prehospital neuroprotection gap with targeted carotid hypothermia.
                </p>
                <Button
                  className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full"
                  asChild
                >
                  <Link href="/technology">
                    See how StrokeShield works
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </ContentSection>

      <RelatedLinks
        links={[
          {
            title: "Technology",
            href: "/technology",
            description: "Explore the engineered thermoelectric cooling stack and control system.",
          },
          {
            title: "The Science",
            href: "/science",
            description: "Phantom testing, biochemical assays, and bioheat modeling validation.",
          },
          {
            title: "Impact",
            href: "/impact",
            description: "Cost, scalability, and rural equity implications of prehospital cooling.",
          },
        ]}
      />
    </PageShell>
  );
}
