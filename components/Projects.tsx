"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight, Plus, Briefcase } from "lucide-react";
import { projects, experience, type Project } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";
import { Badge } from "./ui/badge";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import { cn } from "@/lib/utils";

function statusTone(s: Project["status"]) {
  if (s === "Completed") return "completed" as const;
  if (s === "In Progress") return "progress" as const;
  return "planned" as const;
}

function ProjectCover({ project }: { project: Project }) {
  const initials = project.title
    .split(/[\s-]+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={cn(
        "relative flex h-40 items-center justify-center overflow-hidden rounded-2xl",
        project.accent === "wine"
          ? "bg-gradient-to-br from-wine-deep/40 via-surface to-ink"
          : "bg-gradient-to-br from-denim-deep/40 via-surface to-ink"
      )}
    >
      {/* mesh dots */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <span
        className={cn(
          "font-display text-5xl font-light tracking-tight transition-transform duration-500 group-hover:scale-110",
          project.accent === "wine" ? "text-wine-soft/90" : "text-denim-soft/90"
        )}
      >
        {initials}
      </span>
      <span className="absolute bottom-3 left-4 font-mono text-[0.65rem] uppercase tracking-widest text-cream/40">
        {project.placeholder ? "in the works" : "project"}
      </span>
    </div>
  );
}

export function Projects() {
  return (
    <section id="work" className="section">
      <SectionHeader
        index="02"
        eyebrow="Projects & Experience"
        title={
          <>
            Things I&apos;ve <span className="italic text-denim-soft">made</span>.
          </>
        }
        subtitle="Built mostly to learn — each one taught me something I now reach for every day."
      />

      {/* Projects grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) =>
          project.placeholder ? (
            <motion.div
              key={project.title}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className="group flex min-h-[280px] flex-col rounded-3xl border border-dashed border-white/10 bg-white/[0.015] p-5 transition-colors hover:border-wine/30"
            >
              <ProjectCover project={project} />
              <div className="mt-5 flex flex-1 flex-col items-start">
                <div className="mb-2 flex items-center gap-2">
                  <Plus className="h-4 w-4 text-mauve-dim" />
                  <h3 className="text-lg font-medium text-cream/80">
                    {project.title}
                  </h3>
                </div>
                <p className="text-sm text-mauve-dim">{project.description}</p>
                <div className="mt-auto pt-4">
                  <Badge tone="planned">Planned</Badge>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={project.title}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="glass sheen group flex flex-col p-5 transition-colors duration-300 hover:border-white/20"
            >
              <ProjectCover project={project} />

              <div className="mt-5 flex flex-1 flex-col">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="text-lg font-medium text-cream">
                    {project.title}
                  </h3>
                  <Badge tone={statusTone(project.status)}>
                    {project.status}
                  </Badge>
                </div>

                <p className="text-sm leading-relaxed text-mauve">
                  {project.description}
                </p>

                {project.tech.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[0.7rem] text-cream/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-auto flex items-center gap-2 pt-5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-cream/80 transition-colors hover:border-wine/40 hover:text-cream"
                    >
                      <Github className="h-3.5 w-3.5" /> Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-wine to-wine-deep px-3.5 py-1.5 text-xs text-cream transition-transform hover:-translate-y-0.5"
                    >
                      Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )
        )}
      </motion.div>

      {/* Experience timeline */}
      <Reveal className="mb-10 mt-24 flex items-center gap-3">
        <Briefcase className="h-4 w-4 text-denim-soft" />
        <span className="eyebrow">Professional Experience</span>
      </Reveal>

      <div className="relative pl-6 sm:pl-8">
        {/* timeline rail */}
        <div className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-wine via-denim to-transparent sm:left-1" />

        <div className="space-y-8">
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.1}>
              <div className="relative">
                {/* node */}
                <span
                  className={cn(
                    "absolute -left-[1.65rem] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-ink sm:-left-[1.9rem]",
                    item.current ? "bg-wine" : "bg-denim"
                  )}
                >
                  {item.current && (
                    <span className="absolute h-3.5 w-3.5 animate-ping rounded-full bg-wine/60" />
                  )}
                </span>

                <div className="glass p-6 transition-colors hover:border-white/20">
                  <div className="mb-1 flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-medium text-cream">
                      {item.role}
                    </h3>
                    {item.current ? (
                      <Badge tone="current">Current</Badge>
                    ) : (
                      <span className="font-mono text-xs text-mauve">
                        {item.period}
                      </span>
                    )}
                  </div>
                  <p className="mb-3 font-mono text-sm text-denim-soft">
                    {item.org}
                  </p>
                  <p className="text-sm leading-relaxed text-mauve">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
