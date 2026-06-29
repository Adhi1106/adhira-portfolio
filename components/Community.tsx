"use client";

import { motion } from "framer-motion";
import { community, softSkills } from "@/lib/content";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";

export function Community() {
  return (
    <section id="community" className="section">
      <SectionHeader
        index="03"
        eyebrow="Leadership & Community"
        title={
          <>
            Where I show <span className="italic text-wine-soft">up</span>.
          </>
        }
        subtitle="Outside of class I help run events, support communities, and jump into hackathons whenever I can."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid gap-4 md:grid-cols-3"
      >
        {community.map((c) => (
          <motion.div
            key={c.org}
            variants={staggerItem}
            whileHover={{ y: -5 }}
            className="glass sheen group flex flex-col p-6 transition-colors duration-300 hover:border-white/20"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-wine/20 to-denim/20 text-cream ring-1 ring-white/10">
              <Icon name={c.icon} className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-medium text-cream">{c.org}</h3>
            <p className="mt-0.5 font-mono text-xs text-mauve-dim">
              {c.subtitle}
            </p>
            <p className="mt-3 inline-flex w-fit rounded-full border border-wine/30 bg-wine/10 px-2.5 py-0.5 text-xs text-wine-soft">
              {c.role}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-mauve">
              {c.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Soft skills */}
      <Reveal className="mb-6 mt-20 flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-denim to-transparent" />
        <span className="eyebrow">Soft Skills</span>
      </Reveal>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-wrap gap-3"
      >
        {softSkills.map((skill) => (
          <motion.span
            key={skill}
            variants={staggerItem}
            whileHover={{ scale: 1.06, y: -2 }}
            className="cursor-default rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm text-cream/85 backdrop-blur-sm transition-colors hover:border-denim/50 hover:bg-denim/10 hover:text-cream"
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
