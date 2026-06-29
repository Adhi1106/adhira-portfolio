import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-cream placeholder:text-mauve-dim outline-none backdrop-blur-md transition-all duration-300 focus:border-wine/50 focus:bg-white/[0.05] focus:ring-1 focus:ring-wine/30",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
