"use client";

import { socials } from "@/lib/content";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mx-auto w-full max-w-6xl px-6 pb-12 pt-8 sm:px-8">
      <div className="glass overflow-hidden p-8 sm:p-12">
        <Reveal className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-mauve-dim">
            Thanks for scrolling
          </p>
          <h2 className="mt-4 font-display text-3xl font-light text-cream sm:text-4xl">
            Designed & built by{" "}
            <span className="italic text-gradient">Adhira Praveen</span>
          </h2>

          <div className="mt-7 flex items-center justify-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-mauve transition-all duration-300 hover:-translate-y-1 hover:border-wine/50 hover:text-cream"
              >
                <Icon name={s.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="font-mono text-xs text-mauve-dim">
          © {year} Adhira Praveen. All rights reserved.
        </p>
        <p className="font-mono text-xs text-mauve-dim">
          Built with Next.js · TypeScript · Tailwind · Framer Motion
        </p>
      </div>
    </footer>
  );
}
