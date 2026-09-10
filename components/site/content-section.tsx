import { Reveal } from "./reveal";

interface ContentSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function ContentSection({
  id,
  eyebrow,
  title,
  children,
  className = "",
  dark = false,
}: ContentSectionProps) {
  return (
    <section
      id={id}
      className={`relative py-20 lg:py-28 scroll-mt-28 ${dark ? "bg-primary text-primary-foreground" : "border-b border-primary/10"} ${className}`}
    >
      {dark && <div className="absolute inset-0 aura-navy-deep opacity-50 pointer-events-none" />}
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal>
          <span
            className={`inline-flex items-center gap-3 text-sm font-mono mb-6 ${dark ? "text-primary-foreground/70" : "text-primary"}`}
          >
            <span className={`w-8 h-px ${dark ? "bg-primary-foreground/40" : "bg-primary/50"}`} />
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2
            className={`text-3xl lg:text-5xl font-display tracking-tight text-balance mb-10 ${dark ? "text-primary-foreground" : ""}`}
          >
            {title}
          </h2>
        </Reveal>
        <Reveal delay={160}>{children}</Reveal>
      </div>
    </section>
  );
}
