"use client";

import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn(
        "mb-14 max-w-2xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      <div
        className={cn(
          "mb-4 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        <span className="font-mono text-xs text-wine-soft">({index})</span>
        <span className="h-px w-8 bg-gradient-to-r from-wine to-transparent" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="text-4xl font-light leading-[1.05] text-cream sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-mauve">{subtitle}</p>
      )}
    </Reveal>
  );
}
