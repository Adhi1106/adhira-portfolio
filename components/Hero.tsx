"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Mail, FileText } from "lucide-react";
import { hero, site } from "@/lib/content";
import { Icon } from "./Icon";
import { Button } from "./ui/button";
import { staggerContainer, staggerItem } from "./Reveal";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);

  // rotating subtitle
  const [ti, setTi] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTi((i) => (i + 1) % hero.titles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 pb-16 pt-32 sm:px-8 lg:pt-28"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
        {/* Left — intro */}
        <motion.div
          style={{ y: textY }}
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="order-2 lg:order-1"
        >
          <motion.div variants={staggerItem} className="mb-6 flex items-center gap-3">
            <span className="flex h-2 w-2 items-center justify-center">
              <span className="h-2 w-2 animate-ping rounded-full bg-wine/70" />
              <span className="absolute h-2 w-2 rounded-full bg-wine" />
            </span>
            <span className="eyebrow">Open to internships · Bengaluru</span>
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="font-display text-5xl font-light leading-[1.02] text-cream sm:text-6xl lg:text-7xl"
          >
            {hero.greeting}{" "}
            <span className="italic text-gradient">{hero.name}</span>
          </motion.h1>

          <motion.div
            variants={staggerItem}
            className="mt-5 flex h-7 items-center font-mono text-sm text-denim-soft sm:text-base"
          >
            <span className="mr-2 text-mauve-dim">{"//"}</span>
            <span className="relative inline-block">
              {hero.titles.map((t, i) => (
                <motion.span
                  key={t}
                  className="absolute left-0 whitespace-nowrap"
                  animate={{
                    opacity: ti === i ? 1 : 0,
                    y: ti === i ? 0 : 8,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {t}
                </motion.span>
              ))}
              {/* width-keeper */}
              <span className="invisible whitespace-nowrap">
                {hero.titles.reduce((a, b) => (a.length > b.length ? a : b))}
              </span>
            </span>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="mt-7 max-w-xl space-y-4 text-[0.95rem] leading-relaxed text-mauve"
          >
            {hero.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#work">
              <Button size="lg" variant="primary">
                View Projects <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="#contact">
              <Button size="lg" variant="outline">
                <Mail className="h-4 w-4" /> Contact Me
              </Button>
            </a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="ghost">
                <FileText className="h-4 w-4" /> Resume
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* Right — floating illustration */}
        <motion.div
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative order-1 mx-auto w-full max-w-sm lg:order-2"
        >
          {/* duotone glows */}
          <div className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-wine/25 blur-[90px]" />
          <div className="absolute left-[30%] top-[30%] h-[16rem] w-[16rem] rounded-full bg-denim/25 blur-[80px]" />

          {/* halo ring */}
          <div className="absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

          <div className="relative animate-float">
            <Image
              src={site.heroImage}
              alt="Illustration of Adhira Praveen"
              width={512}
              height={1387}
              priority
              className="relative z-10 mx-auto h-auto w-[78%] max-w-xs drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
            />
          </div>

          {/* floating accent chips */}
          <motion.div
            className="absolute right-0 top-10 glass-soft px-3 py-2 font-mono text-xs text-cream/80 animate-float-slow"
          >
            <span className="text-denim-soft">{"{ }"}</span> code
          </motion.div>
          <motion.div className="absolute -left-2 bottom-24 glass-soft px-3 py-2 font-mono text-xs text-cream/80 animate-float">
            <span className="text-wine-soft">✦</span> AI / ML
          </motion.div>
        </motion.div>
      </div>

      {/* Four cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {hero.cards.map((card) => (
          <motion.div
            key={card.title}
            variants={staggerItem}
            whileHover={{ y: -6 }}
            className="glass sheen group p-6 transition-colors duration-300 hover:border-wine/40"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-wine/20 to-denim/20 text-wine-soft ring-1 ring-white/10 transition-colors group-hover:text-cream">
              <Icon name={card.icon} className="h-5 w-5" />
            </div>
            <h3 className="mb-2 text-base font-medium text-cream">
              {card.title}
            </h3>
            <p className="text-sm leading-relaxed text-mauve">
              {card.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
