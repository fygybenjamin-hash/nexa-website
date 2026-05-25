"use client";

import { FadeIn } from "@/components/motion/FadeIn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  light = false,
  center = true,
}: SectionHeadingProps) {
  return (
    <FadeIn className={center ? "text-center max-w-3xl mx-auto mb-14" : "mb-14"}>
      {eyebrow && (
        <p
          className={`text-sm font-semibold tracking-[0.25em] uppercase mb-3 ${
            light ? "text-gold" : "text-gold"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-gold">{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            light ? "text-white/80" : "text-navy/70"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className={`mt-6 h-1 w-20 bg-gold rounded-full ${center ? "mx-auto" : ""}`} />
    </FadeIn>
  );
}
