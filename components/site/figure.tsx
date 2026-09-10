import Image from "next/image";
import { Reveal } from "./reveal";

interface FigureProps {
  src: string;
  alt: string;
  caption?: string;
  label?: string;
  priority?: boolean;
  className?: string;
  revealDelay?: number;
}

export function Figure({
  src,
  alt,
  caption,
  label,
  priority = false,
  className = "",
  revealDelay = 0,
}: FigureProps) {
  return (
    <Reveal delay={revealDelay}>
      <figure className={className}>
        <div className="relative overflow-hidden rounded-sm border border-primary/15 bg-card shadow-sm shadow-primary/5">
          <Image
            src={src}
            alt={alt}
            width={1400}
            height={900}
            priority={priority}
            className="w-full h-auto object-contain bg-white"
          />
        </div>
        {(label || caption) && (
          <figcaption className="mt-4 space-y-1">
            {label && (
              <span className="block font-mono text-[10px] uppercase tracking-widest text-primary">
                {label}
              </span>
            )}
            {caption && (
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{caption}</p>
            )}
          </figcaption>
        )}
      </figure>
    </Reveal>
  );
}
