"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { ContentSection } from "@/components/site/content-section";
import { RelatedLinks } from "@/components/site/related-links";
import { Reveal } from "@/components/site/reveal";
import { faqItems, team } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const organization = data.get("organization") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(`StrokeShield partnership inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganization: ${organization}\n\n${message}`,
    );
    window.location.href = `mailto:strokeshield.team@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s close the
            <br />
            <span className="text-muted-foreground">prehospital gap together.</span>
          </>
        }
        description="StrokeShield is seeking clinical, manufacturing, and research partners to advance from bench validation toward animal-model studies and prehospital deployment. We'd love to hear from you."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="py-20 lg:py-28 border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <Reveal>
                <h2 className="text-3xl font-display mb-6">Partner with us</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Whether you&apos;re a neurologist, EMS director, medical device manufacturer, or
                  research institution, we are open to collaboration on targeted carotid
                  hypothermia from prototype to clinical impact.
                </p>
              </Reveal>

              <div className="space-y-6 mb-10">
                <Reveal delay={80}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center border border-primary/25 bg-primary/5 text-primary shrink-0">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium">Email</div>
                      <a
                        href="mailto:strokeshield.team@gmail.com"
                        className="text-primary hover:underline"
                      >
                        strokeshield.team@gmail.com
                      </a>
                    </div>
                  </div>
                </Reveal>
                <Reveal delay={160}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center border border-primary/25 bg-primary/5 text-primary shrink-0">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium">Affiliation</div>
                      <p className="text-muted-foreground">
                        Thomas Jefferson High School for Science and Technology
                        <br />
                        Alexandria, Virginia
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={240}>
                <div className="border border-primary/15 p-6">
                  <div className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
                    Research team
                  </div>
                  <div className="space-y-3">
                    {team.map((member) => (
                      <div key={member.name}>
                        <div className="font-medium">{member.name}</div>
                        <div className="text-sm text-muted-foreground">{member.role}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <div className="glass-navy rounded-sm p-8 lg:p-10">
                {submitted ? (
                  <div className="text-center py-12">
                    <h3 className="text-2xl font-display mb-4">Thank you!</h3>
                    <p className="text-muted-foreground mb-6">
                      Your email client should have opened with your message. If not, email us
                      directly at strokeshield.team@gmail.com
                    </p>
                    <Button variant="outline" className="rounded-full" onClick={() => setSubmitted(false)}>
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full name</Label>
                      <Input id="name" name="name" required placeholder="Dr. Jane Smith" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@institution.org"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="organization">Organization</Label>
                      <Input
                        id="organization"
                        name="organization"
                        placeholder="Hospital, university, or company"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell us about your interest in StrokeShield..."
                      />
                    </div>
                    <Button type="submit" className="w-full rounded-full h-12">
                      Send message
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      Opens your email client with a pre-filled message. Patent pending.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ContentSection id="faq" eyebrow="FAQ" title="Frequently asked questions.">
        <Accordion type="single" collapsible className="max-w-3xl">
          {faqItems.map((item, i) => (
            <AccordionItem key={item.question} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-medium hover:text-primary">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </ContentSection>

      <section className="py-20 lg:py-28 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 aura-navy-deep opacity-50 pointer-events-none" />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <h2 className="text-3xl lg:text-5xl font-display mb-6">
              Ready to advance stroke neuroprotection?
            </h2>
            <p className="text-primary-foreground/75 max-w-2xl mx-auto mb-8 leading-relaxed">
              Read the research, review the hardware, then reach out if you want to partner.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full h-12 px-8"
                asChild
              >
                <Link href="/research">
                  Read the research
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 rounded-full h-12 px-8"
                asChild
              >
                <Link href="/technology">Review the technology</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <RelatedLinks
        links={[
          {
            title: "Research Paper",
            href: "/research",
            description: "Full abstract, methodology, discussion, and references.",
          },
          {
            title: "Impact",
            href: "/impact",
            description: "Mission, device comparison, and deployment vision.",
          },
          {
            title: "The Crisis",
            href: "/crisis",
            description: "Why prehospital cooling is urgently needed.",
          },
        ]}
      />
    </PageShell>
  );
}
