import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";

interface RelatedLinksProps {
  links: { title: string; href: string; description: string }[];
}

export function RelatedLinks({ links }: RelatedLinksProps) {
  return (
    <section className="py-20 lg:py-28 bg-secondary/40 border-t border-primary/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal>
          <h2 className="text-2xl lg:text-3xl font-display mb-10">Continue exploring</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {links.map((link, i) => (
            <Reveal key={link.href} delay={i * 80}>
              <Link
                href={link.href}
                className="group block glass-navy rounded-sm p-6 lg:p-8 h-full"
              >
                <h3 className="text-lg font-display mb-2 group-hover:text-primary transition-colors">
                  {link.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {link.description}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-widest text-primary">
                  Read more
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
