import { Reveal } from "./reveal";

interface StatGridProps {
  stats: readonly { value: string; label: string; detail?: string }[];
  columns?: 2 | 3 | 4;
}

export function StatGrid({ stats, columns = 3 }: StatGridProps) {
  const colClass =
    columns === 4
      ? "md:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid grid-cols-1 ${colClass} gap-4 lg:gap-6`}>
      {stats.map((stat, i) => (
        <Reveal key={stat.label} delay={i * 60}>
          <div className="glass-navy rounded-sm p-6 lg:p-8 h-full">
            <div className="text-3xl lg:text-4xl font-display text-primary tracking-tight">
              {stat.value}
            </div>
            <div className="mt-2 text-sm font-medium">{stat.label}</div>
            {stat.detail && (
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{stat.detail}</p>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
