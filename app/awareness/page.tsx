"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { PageHero } from "@/components/site/page-hero";
import { ContentSection } from "@/components/site/content-section";
import { StatGrid } from "@/components/site/stat-grid";
import { RelatedLinks } from "@/components/site/related-links";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Download,
  Languages,
  Eye,
  PersonStanding,
  Smile,
  Hand,
  MessageCircle,
  Clock,
  Phone,
  Heart,
  Brain,
  Users,
  Stethoscope,
  GraduationCap,
  ShieldCheck,
  Instagram,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Stroke Awareness & Education Hub | StrokeShield",
  description:
    "A free, bilingual community resource on stroke: warning signs, risk factors, prevention, the latest research, downloadable BE FAST guides, and the partners working with us across Northern Virginia.",
};

const beFast = [
  {
    letter: "B",
    word: "Balance",
    icon: PersonStanding,
    body: "Watch for a sudden loss of balance or coordination, dizziness that comes out of nowhere, or trouble walking a straight line. If someone suddenly can't stand steady or their gait looks off, take it seriously.",
  },
  {
    letter: "E",
    word: "Eyes",
    icon: Eye,
    body: "Ask about vision. Sudden blurred, doubled, or blackened vision in one or both eyes is a classic and often overlooked stroke sign, especially when it appears with no warning and without an obvious cause like an old headache.",
  },
  {
    letter: "F",
    word: "Face",
    icon: Smile,
    body: "Ask the person to smile. Look for drooping on one side of the face, an uneven smile, or numbness that only affects half the face. Family members are often the first to notice this because they know what someone's normal smile looks like.",
  },
  {
    letter: "A",
    word: "Arms",
    icon: Hand,
    body: "Ask them to raise both arms above their head. If one arm drifts downward, feels weak, or won't lift at all, that's a warning sign. The same check works for legs — sudden one-sided weakness anywhere in the body matters.",
  },
  {
    letter: "S",
    word: "Speech",
    icon: MessageCircle,
    body: "Ask them to repeat a simple sentence. Slurred words, trouble finding the right words, or speech that suddenly doesn't make sense are all signs. Sometimes it isn't slurring at all, it's confusion or an inability to understand what's being said to them.",
  },
  {
    letter: "T",
    word: "Time",
    icon: Clock,
    body: "If you see any of the above, call 911 immediately. Note the time the symptoms started, because that single detail changes what treatments a hospital can offer. Do not wait to see if it passes. Do not drive the person yourself. Call for emergency transport.",
  },
];

const strokeTypes = [
  {
    name: "Ischemic Stroke",
    share: "About 87% of strokes",
    body:
      "This is the most common type. It happens when a blood clot blocks a blood vessel going to the brain. The blood cannot get through, so that part of the brain does not get oxygen. Doctors treat this by removing or dissolving the clot as fast as they can.",
  },
  {
    name: "Hemorrhagic Stroke",
    share: "About 13% of strokes",
    body:
      "This happens when a blood vessel in the brain breaks open and bleeds. It is less common but can be more serious. High blood pressure is the main cause. Doctors treat this by stopping the bleeding and easing pressure on the brain.",
  },
  {
    name: "Transient Ischemic Attack (TIA)",
    share: "Often called a 'mini-stroke'",
    body:
      "A TIA feels just like a stroke, but it goes away on its own, usually within minutes or a few hours. Do not ignore it. A TIA is a strong warning sign. About 1 in 3 people who have a TIA will have a full stroke later, and it can happen soon. Always call 911 for a TIA, just like a stroke.",
  },
];

const riskFactors = [
  {
    category: "Factors you can manage",
    icon: Heart,
    items: [
      "High blood pressure — the biggest risk factor. Often has no symptoms",
      "Irregular heartbeat (like atrial fibrillation), which lets blood clot inside the heart",
      "Diabetes, which damages blood vessels over time",
      "High cholesterol",
      "Smoking or vaping",
      "Being overweight, not being active, and eating a lot of salty or processed food",
      "Drinking too much alcohol",
      "Sleep apnea (trouble breathing during sleep)",
    ],
  },
  {
    category: "Factors you can't change, but should know",
    icon: Brain,
    items: [
      "Age — risk goes up after 55, but stroke can happen at any age",
      "Family history of stroke or heart disease",
      "Race — Black adults in the U.S. have almost double the stroke risk of white adults, often at a younger age",
      "Sex — women have extra risk during pregnancy, from birth control pills, and during menopause",
      "Having had a stroke or TIA before",
      "Certain inherited blood clotting disorders",
    ],
  },
];

const researchThemes = [
  {
    title: "The clock inside the brain",
    body:
      "Every minute an ischemic stroke goes untreated, the average patient loses about 1.9 million neurons, based on landmark research by Dr. Jeffrey Saver in 2006 that's still cited constantly in stroke literature today. That number is why the medical world built an entire vocabulary around speed: 'time is brain' isn't a slogan, it's a direct summary of decades of outcome data. Every 15-minute delay in restoring blood flow measurably lowers the odds of a patient walking out of the hospital independently.",
  },
  {
    title: "There is a time limit for treatment",
    body:
      "Doctors can give a clot-busting medicine, but only within about 4.5 hours after symptoms start. The sooner it is given, the better it works. Some patients can also get a procedure to remove the clot, sometimes up to 24 hours later, if a brain scan shows it can still help. This is why speed matters so much: getting to the hospital fast, and telling doctors the exact time symptoms started, decides what treatments are still possible.",
  },
  {
    title: "Prevention research keeps getting stronger",
    body:
      "Large, long-running studies like the Framingham Heart Study and the more recent INTERSTROKE study, which looked at stroke risk across 32 countries, have consistently found that roughly 90% of stroke risk can be explained by a relatively short list of modifiable factors, led by high blood pressure. That is genuinely good news: it means most strokes are not random bad luck, they're the downstream result of things that can be screened for and managed years before an event happens.",
  },
  {
    title: "Recognition still lags behind treatment",
    body:
      "Even with better hospital-based treatments than ever before, a large share of stroke patients still arrive too late to receive them, largely because bystanders and even patients themselves don't recognize the symptoms or hesitate, hoping they'll pass. Public education campaigns that teach simple symptom checklists, like BE FAST, have been shown in multiple community health studies to shorten the time between symptom onset and calling 911, which is precisely the delay that costs the most brain tissue.",
  },
  {
    title: "Disparities in stroke outcomes are well documented",
    body:
      "Research consistently shows that stroke death rates are meaningfully higher in the Southeastern United States, an area epidemiologists call the 'Stroke Belt,' and that Black Americans experience stroke earlier in life and with worse outcomes than white Americans, even after accounting for other risk factors. Hispanic communities often face a different barrier: not biological risk, but access, language, and awareness gaps that delay both prevention and emergency response. This is exactly why locally-targeted, culturally responsive, and bilingual outreach isn't a nice extra, it's a necessary part of closing the outcome gap.",
  },
];

const partners = [
  {
    name: "Loudoun Free Clinic",
    role: "Bilingual pamphlet distribution",
    body:
      "Working alongside the clinic's team, including Sunny, we finalized a bilingual English and Spanish stroke awareness pamphlet built specifically for the clinic's patient population, which is roughly 90% Hispanic, and helped get it into patients' hands. We're now exploring in-person educational sessions based on patient interest the clinic has surfaced.",
  },
  {
    name: "Virginia Department of Health (VDH) Stroke Team",
    role: "Helping extend their statewide framework",
    body:
      "We're working with the VDH Stroke Team to help distribute and extend their existing Stroke Smart Virginia framework into Northern Virginia, using their established free materials and branding rather than reinventing what already works well across the state.",
  },
  {
    name: "Fairfax County Health Department",
    role: "Community outreach, in progress",
    body:
      "We've opened conversations to help distribute stroke education resources in Fairfax County, with a focus on reaching the African-American community, a population that carries a disproportionately high stroke burden nationally.",
  },
];

export default function AwarenessPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Community Resource · Free & Open to Share"
        title={
          <>
            Stroke Awareness
            <br />
            <span className="text-muted-foreground">& Education Hub.</span>
          </>
        }
        description="A public, no-cost resource built for our community: how to recognize a stroke in seconds, what actually happens inside the brain, who's most at risk, what current research tells us, and downloadable bilingual materials you can hand out, print, or teach from today."
        crumbs={[{ label: "Stroke Awareness" }]}
      />

      {/* Prominent quick-access strip */}
      <section className="border-b border-primary/10 bg-secondary/40">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mr-2">
              Jump to:
            </span>
            {[
              { label: "BE FAST signs", href: "#be-fast" },
              { label: "Understanding stroke", href: "#understanding-stroke" },
              { label: "Risk factors", href: "#risk-factors" },
              { label: "Research", href: "#research" },
              { label: "Materials & downloads", href: "#materials" },
              { label: "Our partners", href: "#partners" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full border border-primary/20 bg-background px-4 py-1.5 text-xs font-medium text-foreground/80 hover:text-primary hover:border-primary/40 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://www.instagram.com/stroke.shield"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-1.5 text-xs font-medium hover:bg-primary/90 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              @stroke.shield
            </a>
          </div>
        </div>
      </section>

      {/* Emergency callout */}
      <section className="bg-primary text-primary-foreground">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 shrink-0" />
            <p className="text-sm sm:text-base">
              <strong>If you think someone is having a stroke right now, call 911 immediately.</strong>{" "}
              Do not wait. Do not drive them yourself. Note the time symptoms started.
            </p>
          </div>
          <a
            href="tel:911"
            className="shrink-0 rounded-full bg-primary-foreground text-primary px-6 py-2 text-sm font-medium hover:bg-primary-foreground/90 transition-colors"
          >
            Call 911
          </a>
        </div>
      </section>

      {/* Bilingual notice */}
      <section className="border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-sm border border-primary/15 bg-secondary/30 px-6 py-5">
              <Languages className="w-5 h-5 text-primary shrink-0" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                Everything you can download on this page comes in{" "}
                <strong className="text-foreground">English and Spanish</strong>. We made this
                page for everyone in our community, including the many Spanish-speaking patients
                we work with at Loudoun Free Clinic. Look for the language tag next to each
                download below.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BE FAST */}
      <ContentSection
        id="be-fast"
        eyebrow="Learn it in two minutes. Use it for the rest of your life."
        title="BE FAST: six letters that can save a brain."
      >
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-8">
          BE FAST is an easy way to remember the signs of a stroke. Doctors and health workers use
          it because it is easy to remember, even when you are scared. Our BE FAST Northern
          Virginia project wants to teach this to at least 25,000 people in our area.
        </p>
        <div className="mb-12 relative overflow-hidden rounded-sm border border-primary/15 bg-card aspect-[16/6] flex items-center justify-center max-w-3xl">
          <img
            src="/images/awareness/be-fast-chart.png"
            alt="BE FAST stroke warning signs chart"
            className="w-full h-full object-contain"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
              const fallback = e.currentTarget.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = "flex";
            }}
          />
          <div className="hidden flex-col items-center justify-center gap-2 text-muted-foreground/60 p-8 text-center absolute inset-0">
            <Eye className="w-8 h-8" />
            <span className="text-xs font-mono uppercase tracking-widest">
              Image placeholder — add be-fast-chart.png to /public/images/awareness
            </span>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {beFast.map((item) => (
            <Reveal key={item.letter} delay={60}>
              <div className="h-full rounded-sm border border-primary/15 bg-card p-6 lg:p-7 hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground font-display text-xl shrink-0">
                    {item.letter}
                  </span>
                  <div className="flex items-center gap-2">
                    <item.icon className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-display">{item.word}</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-10 rounded-sm border border-primary/20 bg-primary/5 p-6 lg:p-8">
            <p className="text-base leading-relaxed">
              <strong className="text-foreground">
                The most important thing to remember:
              </strong>{" "}
              <span className="text-muted-foreground">
                you do not need all six signs to act. Even just one sign, if it happens suddenly,
                is enough reason to call 911. Stroke usually does not hurt. That is why people
                often wait, thinking it is not serious. It can be very serious. Do not wait.
              </span>
            </p>
          </div>
        </Reveal>
      </ContentSection>

      {/* Understanding stroke */}
      <ContentSection
        id="understanding-stroke"
        eyebrow="The basics, explained plainly"
        title="What is actually happening in a stroke?"
        dark
      >
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6 text-primary-foreground/85 leading-relaxed text-lg">
            <p>
              A stroke happens when blood stops flowing to part of the brain. This can happen two
              ways: a blood vessel gets blocked, or a blood vessel breaks open and bleeds. Brain
              cells need blood all the time to stay alive. When the blood stops, brain cells start
              to die in just minutes.
            </p>
            <p>
              A stroke can change what a person is able to do. It can affect speech, movement on
              one side of the body, eyesight, memory, or balance. Some people get better with
              therapy. Some changes may not go away.
            </p>
            <p>
              Stroke is common, and it is one of the top causes of death and disability in the
              United States. The good news: many strokes can be prevented. Managing your health
              and getting help fast both make a big difference.
            </p>
            <div className="relative overflow-hidden rounded-sm border border-primary-foreground/20 bg-primary-foreground/5 aspect-[4/3] flex items-center justify-center">
              <img
                src="/images/awareness/what-happens-in-a-stroke.png"
                alt="Diagram showing what happens in the brain during a stroke"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div className="hidden flex-col items-center justify-center gap-2 text-primary-foreground/50 p-8 text-center absolute inset-0">
                <Brain className="w-10 h-10" />
                <span className="text-xs font-mono uppercase tracking-widest">
                  Image placeholder — add what-happens-in-a-stroke.png to /public/images/awareness
                </span>
              </div>
            </div>
          </div>
          <StatGrid
            columns={2}
            stats={[
              {
                value: "1 in 4",
                label: "Adults over 25 may have a stroke",
                detail: "World Stroke Organization",
              },
              {
                value: "~1.9M",
                label: "Brain cells lost every minute",
                detail: "When a stroke is not treated (Saver, 2006)",
              },
              {
                value: "4.5 hrs",
                label: "Time window for clot-busting medicine",
                detail: "Starts counting from when symptoms begin",
              },
              {
                value: "80%+",
                label: "Of strokes may be prevented",
                detail: "By managing your health",
              },
            ]}
          />
        </div>
      </ContentSection>

      {/* Stroke types */}
      <ContentSection
        eyebrow="Not all strokes are the same"
        title="The three kinds of stroke, and why the difference matters."
      >
        <div className="space-y-6">
          {strokeTypes.map((type, i) => (
            <Reveal key={type.name} delay={i * 80}>
              <div className="grid md:grid-cols-[1fr_2.5fr] gap-4 md:gap-10 rounded-sm border border-primary/15 bg-card p-6 lg:p-8">
                <div>
                  <h3 className="text-xl font-display mb-1">{type.name}</h3>
                  <span className="text-xs font-mono uppercase tracking-widest text-primary">
                    {type.share}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{type.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </ContentSection>

      {/* Risk factors */}
      <ContentSection
        id="risk-factors"
        eyebrow="Know your numbers"
        title="Who is at risk, and what actually raises that risk."
      >
        <div className="grid lg:grid-cols-2 gap-8">
          {riskFactors.map((group) => (
            <Reveal key={group.category} from="left">
              <div className="h-full rounded-sm border border-primary/15 bg-card p-7 lg:p-9">
                <div className="flex items-center gap-3 mb-6">
                  <group.icon className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-display">{group.category}</h3>
                </div>
                <ul className="space-y-4">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}>
          <p className="mt-10 max-w-3xl text-muted-foreground leading-relaxed">
            Knowing these factors isn't about anxiety, it's about action. Regular blood pressure
            checks, an annual physical, honest conversations with a doctor about family history,
            and small sustained changes to diet, movement, and sleep are, according to decades of
            population research, the most effective stroke prevention tools that exist. None of
            them require a hospital visit to start.
          </p>
        </Reveal>
      </ContentSection>

      {/* Research */}
      <ContentSection
        id="research"
        eyebrow="What the evidence tells us"
        title="Stroke research, translated out of the journals."
        dark
      >
        <p className="max-w-3xl text-primary-foreground/80 leading-relaxed text-lg mb-12">
          Stroke research moves fast, and a lot of it stays locked inside academic papers that
          most people never see. Here's an honest summary of the research themes that shape how
          stroke is treated and prevented today, written the way we'd explain it to a family
          member.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {researchThemes.map((theme, i) => (
            <Reveal key={theme.title} delay={i * 70}>
              <div className="h-full border border-primary-foreground/15 p-6 lg:p-7">
                <h3 className="text-lg font-display mb-3">{theme.title}</h3>
                <p className="text-sm text-primary-foreground/75 leading-relaxed">{theme.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </ContentSection>

      {/* Materials Hub */}
      <ContentSection
        id="materials"
        eyebrow="Free to download, print, and share"
        title="Educational materials hub."
      >
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-10">
          We have two pamphlets right now, made with Loudoun Free Clinic: one in English, and one
          in Spanish. Both are free to download, print, and hand out. We are working on more,
          including a BE FAST pocket card and new pictures that explain stroke, so check back
          soon.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: "Stroke Awareness Pamphlet (English)",
              desc: "Developed with Loudoun Free Clinic. Covers symptoms, risk factors, and what to do in an emergency.",
              tag: "PDF · English",
              image: "pamphlet-english-thumbnail.png",
            },
            {
              title: "Folleto de Conciencia sobre el Derrame Cerebral (Español)",
              desc: "Spanish translation of our stroke awareness pamphlet, built for our Spanish-speaking community.",
              tag: "PDF · Español",
              image: "pamphlet-spanish-thumbnail.png",
            },
            {
              title: "Stroke Smart Virginia Materials",
              desc: "Free state-level resources from the VDH Stroke Team, used as the foundation for our regional outreach.",
              tag: "External · VDH",
              image: "vdh-materials-thumbnail.png",
            },
          ].map((m, i) => (
            <Reveal key={m.title} delay={i * 60}>
              <div className="h-full flex flex-col rounded-sm border border-primary/15 bg-card p-6">
                <div className="relative overflow-hidden rounded-sm border border-primary/15 bg-secondary/20 aspect-[4/3] mb-4 flex items-center justify-center">
                  <img
                    src={`/images/awareness/${m.image}`}
                    alt={m.title}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = "flex";
                    }}
                  />
                  <div className="hidden flex-col items-center justify-center gap-2 text-muted-foreground/50 p-4 text-center absolute inset-0">
                    <Download className="w-6 h-6" />
                    <span className="text-[10px] font-mono uppercase tracking-widest">
                      Add {m.image} to /public/images/awareness
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-primary mb-3">
                  {m.tag}
                </span>
                <h3 className="text-base font-display mb-2">{m.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  {m.desc}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full border-primary/30 w-fit"
                  asChild
                >
                  <Link href="/contact">
                    <Download className="w-3.5 h-3.5 mr-2" />
                    Request access
                  </Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={180}>
          <div className="mt-6 rounded-sm border border-dashed border-primary/25 bg-secondary/30 p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">More on the way:</strong> a BE FAST pocket
              card, new infographics, and additional bilingual materials are all in progress.
              Follow our Instagram{" "}
              <a
                href="https://www.instagram.com/stroke.shield"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-4"
              >
                @stroke.shield
              </a>{" "}
              to see new resources as soon as they drop.
            </p>
          </div>
        </Reveal>
      </ContentSection>

      {/* Instagram callout */}
      <section className="border-y border-primary/10 bg-primary text-primary-foreground">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-14 lg:py-16">
          <Reveal>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-primary-foreground/80 mb-5">
                  <Instagram className="w-3.5 h-3.5" />
                  Follow along
                </span>
                <h2 className="text-3xl lg:text-4xl font-display tracking-tight mb-4">
                  We're posting stroke education year-round on Instagram.
                </h2>
                <p className="text-primary-foreground/80 leading-relaxed text-lg">
                  Warning sign breakdowns, real research explained simply, partner
                  spotlights, and updates as new materials go live. It's the fastest way to
                  stay current between visits here.
                </p>
              </div>
              <a
                href="https://www.instagram.com/stroke.shield"
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 inline-flex items-center gap-3 rounded-full bg-primary-foreground text-primary px-7 py-4 font-medium hover:bg-primary-foreground/90 transition-colors"
              >
                <Instagram className="w-5 h-5" />
                @stroke.shield
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Partners */}
      <ContentSection
        id="partners"
        eyebrow="Working together across Northern Virginia"
        title="Our community partners."
        dark
      >
        <p className="max-w-3xl text-primary-foreground/80 leading-relaxed text-lg mb-12">
          None of this work happens alone. We're helping these organizations distribute and
          extend their own trusted stroke education resources across Northern Virginia, adding
          our own outreach and materials alongside theirs.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {partners.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <div className="h-full border border-primary-foreground/15 p-6 lg:p-7">
                <div className="flex items-start gap-3 mb-3">
                  <Users className="w-5 h-5 text-primary-foreground/70 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-lg font-display">{p.name}</h3>
                    <span className="text-xs font-mono uppercase tracking-widest text-primary-foreground/60">
                      {p.role}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-primary-foreground/75 leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </ContentSection>

      {/* What's ahead */}
      <ContentSection
        eyebrow="What's ahead"
        title="Where this initiative is headed next."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: GraduationCap,
              title: "In-person education sessions",
              body: "We're gauging patient interest with Loudoun Free Clinic to host live stroke education sessions directly in the community.",
            },
            {
              icon: Stethoscope,
              title: "An online public health course",
              body: "We're exploring a self-paced course covering stroke recognition and prevention, built to be freely accessible to anyone.",
            },
            {
              icon: ShieldCheck,
              title: "New regional partnerships",
              body: "We're reaching out to more first responder and community health organizations across Northern Virginia to expand where these materials reach.",
            },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 70}>
              <div className="h-full rounded-sm border border-primary/15 bg-card p-7">
                <f.icon className="w-6 h-6 text-primary mb-4" />
                <h3 className="text-lg font-display mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </ContentSection>

      {/* Clear separation note */}
      <section className="border-t border-primary/10 bg-secondary/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-sm text-muted-foreground leading-relaxed">
                A note on how this page fits into our broader work: this Stroke Awareness Hub is a{" "}
                <strong className="text-foreground">public health education resource</strong>,
                built independently from our device development work on the StrokeShield
                thermoelectric neuroprotection patch. We keep these efforts clearly separate so
                that partners like the Virginia Department of Health can support community
                education without it being read as an endorsement of any specific product. If
                you're curious about the device itself, you can read about it on our{" "}
                <Link href="/technology" className="text-primary underline underline-offset-4">
                  Technology
                </Link>{" "}
                and{" "}
                <Link href="/crisis" className="text-primary underline underline-offset-4">
                  Crisis
                </Link>{" "}
                pages.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <RelatedLinks
        links={[
          {
            title: "Contact & Partnerships",
            href: "/contact",
            description: "Request materials, propose a collaboration, or ask about our course.",
          },
          {
            title: "The Crisis",
            href: "/crisis",
            description: "Why every minute of untreated stroke matters, explained in depth.",
          },
          {
            title: "Achievements",
            href: "/achievements",
            description: "Milestones from our broader stroke innovation and outreach work.",
          },
        ]}
      />
    </PageShell>
  );
}
