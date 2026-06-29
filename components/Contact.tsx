"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check, ArrowUpRight, FileText } from "lucide-react";
import { contact, site } from "@/lib/content";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSend = () => {
    const to = "adhirapraveen1106@gmail.com";
    const subject = encodeURIComponent(
      form.subject || `Hello from ${form.name || "your portfolio"}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const ready = form.name && form.email && form.message;

  return (
    <section id="contact" className="section">
      <SectionHeader
        index="05"
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <span className="italic text-wine-soft">connect</span>.
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Left — channels */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 space-y-4 text-base leading-relaxed text-mauve"
          >
            {contact.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {contact.channels.map((c) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="glass sheen group flex items-center gap-3 p-4 transition-colors hover:border-wine/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-wine-soft ring-1 ring-white/10 transition-colors group-hover:bg-wine/15 group-hover:text-cream">
                  <Icon name={c.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[0.65rem] uppercase tracking-widest text-mauve-dim">
                    {c.label}
                  </p>
                  <p className="truncate text-sm text-cream/90">{c.value}</p>
                </div>
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-mauve-dim transition-colors group-hover:text-cream" />
              </motion.a>
            ))}
          </motion.div>

          <Reveal delay={0.1} className="mt-3">
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="glass sheen group flex items-center gap-3 p-4 transition-colors hover:border-denim/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-denim-soft ring-1 ring-white/10 transition-colors group-hover:bg-denim/15 group-hover:text-cream">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[0.65rem] uppercase tracking-widest text-mauve-dim">
                  Resume
                </p>
                <p className="text-sm text-cream/90">Download PDF</p>
              </div>
              <ArrowUpRight className="ml-auto h-4 w-4 text-mauve-dim transition-colors group-hover:text-cream" />
            </a>
          </Reveal>
        </div>

        {/* Right — form */}
        <Reveal delay={0.1}>
          <div className="glass p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-mauve">Name</label>
                <Input
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-xs text-mauve">Email</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@email.com"
                />
              </div>
            </div>
            <div className="mt-4 space-y-1.5">
              <label className="font-mono text-xs text-mauve">Subject</label>
              <Input
                value={form.subject}
                onChange={update("subject")}
                placeholder="What's this about?"
              />
            </div>
            <div className="mt-4 space-y-1.5">
              <label className="font-mono text-xs text-mauve">Message</label>
              <Textarea
                rows={5}
                value={form.message}
                onChange={update("message")}
                placeholder="Tell me a little about it…"
              />
            </div>

            <Button
              onClick={handleSend}
              disabled={!ready}
              size="lg"
              variant="primary"
              className="mt-6 w-full"
            >
              {sent ? (
                <>
                  <Check className="h-4 w-4" /> Opening your mail app…
                </>
              ) : (
                <>
                  Send Message <Send className="h-4 w-4" />
                </>
              )}
            </Button>
            <p className="mt-3 text-center font-mono text-[0.7rem] text-mauve-dim">
              Opens your email client with the message ready to send.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
