"use client";

import { motion } from "framer-motion";
import { beyond } from "@/lib/content";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import { staggerContainer, staggerItem } from "./Reveal";

export function Beyond() {
  return (
    <section id="beyond" className="section">
      <SectionHeader
        index="04"
        eyebrow="Beyond Coding"
        title={
          <>
            {beyond.heading.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="italic text-denim-soft">
              {beyond.heading.split(" ").slice(-1)}
            </span>
          </>
        }
      />

      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="space-y-5 text-base leading-relaxed text-mauve lg:sticky lg:top-32 lg:self-start"
        >
          {beyond.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="flex gap-2 pt-2">
            <span className="h-1.5 w-12 rounded-full bg-wine" />
            <span className="h-1.5 w-6 rounded-full bg-denim" />
            <span className="h-1.5 w-3 rounded-full bg-mauve/40" />
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {beyond.cards.map((card) => (
            <motion.div
              key={card.title}
              variants={staggerItem}
              whileHover={{ y: -5 }}
              className="glass sheen group flex flex-col p-6 transition-colors duration-300 hover:border-wine/30"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.04] text-wine-soft ring-1 ring-white/10 transition-all duration-300 group-hover:bg-wine/15 group-hover:text-cream">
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
      </div>
    </section>
  );
}
