import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.68rem] uppercase tracking-wider transition-colors",
  {
    variants: {
      tone: {
        completed: "border-denim/40 bg-denim/10 text-denim-soft",
        progress: "border-wine/40 bg-wine/10 text-wine-soft",
        planned: "border-white/15 bg-white/5 text-mauve",
        current: "border-wine/45 bg-wine/15 text-wine-soft",
      },
    },
    defaultVariants: { tone: "completed" },
  }
);

export function Badge({
  className,
  tone,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
