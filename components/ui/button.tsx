"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-wine to-wine-deep text-cream shadow-[0_10px_40px_-12px_rgba(178,58,82,0.6)] hover:shadow-[0_14px_50px_-10px_rgba(178,58,82,0.8)] hover:-translate-y-0.5",
        denim:
          "bg-gradient-to-r from-denim to-denim-deep text-cream shadow-[0_10px_40px_-12px_rgba(91,139,208,0.55)] hover:shadow-[0_14px_50px_-10px_rgba(91,139,208,0.75)] hover:-translate-y-0.5",
        outline:
          "border border-white/15 bg-white/[0.03] text-cream backdrop-blur-md hover:border-wine/50 hover:bg-wine/10 hover:-translate-y-0.5",
        ghost: "text-mauve hover:text-cream hover:bg-white/5",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
