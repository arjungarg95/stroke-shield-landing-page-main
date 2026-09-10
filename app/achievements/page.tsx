import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { ContentSection } from "@/components/site/content-section";
import { RelatedLinks } from "@/components/site/related-links";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Medal, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Achievements | StrokeShield",
  description:
    "Notable accomplishments from the StrokeShield team, including competition recognition, scientific showcase wins, and intellectual property progress.",
};

const achievements = [
  {
    title: "Honorable Mention",
    subtitle: "School Science Fair",
    description:
      "Recognized for a compelling and technically grounded approach to prehospital neuroprotection and translational medical device design.",
    icon: Medal,
  },
  {
    title: "Top 100 Finalist",
    subtitle: "Blue Ocean Student Entrepreneurship Competition Pitch",
    description:
      "Selected among the top entrepreneurial student teams for a high-impact pitch centered on stroke intervention and scalable medtech innovation.",
    icon: Sparkles,
  },
  {
    title: "Patent Pending",
    subtitle: "Intellectual Property Progress",
    description:
      "The StrokeShield concept has advanced through the patent process, reflecting the team’s commitment to building a defensible, real-world solution.",
    icon: Award,
  },
];

export default function AchievementsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Achievements"
        title={
          <>
            Milestones that reflect
            <br />
            <span className="text-muted-foreground">our momentum.</span>
          </>
        }
        description="The StrokeShield team has earned recognition for innovation, entrepreneurship, and scientific rigor as we work toward a practical prehospital stroke intervention."
        crumbs={[{ label: "Achievements" }]}
      />

      <ContentSection eyebrow="Recognition" title="Selected accomplishments and milestones.">
        <div className="grid lg:grid-cols-3 gap-6">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 80}>
                <div className="h-full border border-primary/15 bg-card p-8 lg:p-10 transition-colors hover:border-primary/35">
                  <div className="flex h-12 w-12 items-center justify-center border border-primary/20 bg-primary/5 text-primary mb-6">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-3">
                    {item.subtitle}
                  </div>
                  <h3 className="text-2xl font-display mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </ContentSection>

      <ContentSection eyebrow="What it means" title="A growing foundation for clinical translation." dark>
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          <div className="space-y-5 text-primary-foreground/80 leading-relaxed text-lg">
            <p>
              These milestones reflect more than recognition; they signal that the StrokeShield
              concept is resonating with both scientific and entrepreneurial communities.
            </p>
            <p>
              As the work advances from experimental validation toward broader collaboration, each
              accomplishment reinforces the importance of building a device that is technically
              credible, clinically relevant, and ready for real-world impact.
            </p>
          </div>
          <div className="glass-navy rounded-sm p-8 lg:p-10">
            <h3 className="font-display text-2xl mb-4">Looking ahead</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              The team is focused on expanding validation, strengthening partnerships, and moving
              toward the next stage of prehospital deployment.
            </p>
            <Button className="rounded-full" asChild>
              <Link href="/contact">
                Partner with us
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </ContentSection>

      <RelatedLinks
        links={[
          {
            title: "Technology",
            href: "/technology",
            description: "See the engineering and prototype work behind the device.",
          },
          {
            title: "Research",
            href: "/research",
            description: "Review the scientific methodology, validation, and references.",
          },
          {
            title: "Contact",
            href: "/contact",
            description: "Reach out to talk about collaboration, partnerships, or media inquiries.",
          },
        ]}
      />
    </PageShell>
  );
}
