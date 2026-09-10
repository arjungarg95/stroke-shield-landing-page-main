"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";
import { AnimatedWave } from "./animated-wave";

const footerLinks: Record<
  string,
  { name: string; href: string; badge?: string }[]
> = {
  "Stroke Awareness": [
    { name: "BE FAST Warning Signs", href: "/awareness#be-fast" },
    { name: "Stroke Education", href: "/awareness#understanding-stroke" },
    { name: "Bilingual Pamphlets", href: "/awareness#materials" },
    { name: "Our Partners", href: "/awareness#partners" },
  ],
  Platform: [
    { name: "The Crisis", href: "/crisis" },
    { name: "Technology", href: "/technology" },
    { name: "The Science", href: "/science" },
    { name: "Impact", href: "/impact" },
  ],
  Research: [
    { name: "Full Paper", href: "/research" },
    { name: "Phantom Testing", href: "/science#phantom" },
    { name: "Acidosis Assay", href: "/science#assay" },
    { name: "Bioheat Modeling", href: "/science#bioheat" },
  ],
  Company: [
    { name: "Mission", href: "/impact#mission" },
    { name: "Achievements", href: "/achievements" },
    { name: "The Team", href: "/research#team" },
    { name: "Partner with us", href: "/contact", badge: "Open" },
    { name: "Contact", href: "/contact" },
  ],
  Resources: [
    { name: "References", href: "/research#references" },
    { name: "Device Comparison", href: "/impact#comparison" },
    { name: "FAQ", href: "/contact#faq" },
    { name: "Future Work", href: "/impact#future" },
  ],
};

const socialLinks = [
  { name: "Email", href: "mailto:strokeshield.team@gmail.com" },
  { name: "Research", href: "/research" },
  { name: "Contact", href: "/contact" },
];

export function FooterSection() {
  return (
    <footer className="relative border-t border-primary/10 bg-secondary/30">
      {/* Animated wave background */}
      <div className="absolute inset-0 h-64 opacity-20 pointer-events-none overflow-hidden">
        <AnimatedWave />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-7 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="col-span-2">
              <Link href="/" className="inline-flex items-center gap-2 mb-6" aria-label="StrokeShield home">
                <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-background/90 p-1 shadow-sm ring-1 ring-primary/10">
                  <Image
                    src="/actual_logo.png"
                    alt="StrokeShield logo"
                    width={48}
                    height={48}
                    className="h-full w-full object-cover scale-[1.4]"
                  />
                </div>
                <span className="text-2xl font-display">StrokeShield</span>
                <span className="text-xs text-primary/70 font-mono">™</span>
              </Link>

              <p className="text-muted-foreground leading-relaxed mb-6 max-w-xs">
                A noninvasive thermoelectric wearable inducing rapid prehospital
                carotid hypothermia. Saving brains in transit.
              </p>

              <a
                href="https://www.instagram.com/stroke.shield"
                target="_blank"
                rel="noopener noreferrer"
                className="group mb-6 inline-flex items-center gap-3 rounded-full border border-primary/25 bg-primary/5 pl-2 pr-4 py-2 hover:bg-primary/10 hover:border-primary/40 transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shrink-0">
                  <Instagram className="w-4 h-4" />
                </span>
                <span className="text-sm font-medium">
                  Follow @stroke.shield
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <div className="flex flex-wrap gap-6">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-sm font-medium mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
                      >
                        {link.name}
                        {link.badge && (
                          <span className="text-xs px-2 py-0.5 bg-primary text-primary-foreground rounded-full">
                            {link.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            2026 StrokeShield. All rights reserved. Patent pending.
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <a
              href="https://www.instagram.com/stroke.shield"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Instagram className="w-4 h-4" />
              @stroke.shield
            </a>
            <span className="hidden sm:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Investigational device &middot; Not yet FDA cleared
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
