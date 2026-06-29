"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { skillGroups, skillsQuote } from "@/lib/content";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader
        index="01"
        eyebrow="Skills & Toolkit"
        title={
          <>
            What I build <span className="italic text-wine-soft">with</span>.
          </>
        }
        subtitle="A growing toolkit across languages, the web, and AI — grouped by how I actually use it."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map((group) => (
          <motion.div
            key={group.title}
            variants={staggerItem}
            whileHover={{ y: -5 }}
            className="glass sheen group flex flex-col p-6 transition-colors duration-300 hover:border-white/20"
          >
            <div className="mb-5 flex items-center gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl ring-1 ring-white/10",
                  group.accent === "wine"
                    ? "bg-wine/15 text-wine-soft"
                    : "bg-denim/15 text-denim-soft"
                )}
              >
                <Icon name={group.icon} className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-medium text-cream">{group.title}</h3>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>

            <p className="mt-auto text-sm leading-relaxed text-mauve">
              {group.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <Reveal delay={0.1} className="mt-12">
        <div className="glass relative overflow-hidden p-8 sm:p-10">
          <Quote className="absolute -left-2 -top-2 h-20 w-20 text-wine/10" />
          <p className="relative font-display text-xl font-light italic leading-relaxed text-cream/90 sm:text-2xl">
            “{skillsQuote}”
          </p>
        </div>
      </Reveal>
    </section>
  );
}
