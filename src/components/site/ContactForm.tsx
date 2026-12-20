"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/site-data";
import { EASE } from "./motion";

export const TOPICS = ["Partnership", "Investment", "A project", "Team training", "Joining a cohort"] as const;

/* Contact form. There is no mail server yet, so "Send message" opens the visitor's email app
   with everything pre-filled to the Faidhaa inbox. */
export default function ContactForm({ initialTopic }: { initialTopic?: string }) {
  const [topic, setTopic] = useState<string>(TOPICS.includes(initialTopic as (typeof TOPICS)[number]) ? (initialTopic as string) : "Partnership");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const subject = `Website enquiry: ${topic}${get("org") ? ` · ${get("org")}` : ""}`;
    const body = [
      `Interested in: ${topic}`,
      `Name: ${get("name")}`,
      `Organisation: ${get("org")}`,
      `Email: ${get("email")}`,
      `Phone / WhatsApp: ${get("phone")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      className="flex flex-col gap-[22px] rounded-[28px] bg-navy text-white"
      style={{ padding: "clamp(28px,4vw,48px)" }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
    >
      <h2 className="m-0 font-bold tracking-[-0.03em]" style={{ fontSize: "clamp(28px,2.6vw,38px)" }}>Send us a message</h2>

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-3 p-0 text-sm text-[#C9D3E6]">I&apos;m interested in</legend>
        <LayoutGroup id="topics">
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((t) => {
              const on = t === topic;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTopic(t)}
                  className="relative min-h-11 cursor-pointer rounded-full px-[18px] text-sm font-medium transition-colors duration-300"
                  style={{ border: `1.5px solid ${on ? "#FFFFFF" : "#4A62A0"}`, color: on ? "#102653" : "#FFFFFF", background: "transparent" }}
                >
                  {on && <motion.span layoutId="topic-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span className="relative">{t}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </fieldset>

      <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">Full name<input name="name" type="text" required autoComplete="name" placeholder="Your name" className="field" /></label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">Organisation<input name="org" type="text" autoComplete="organization" placeholder="Company or institution" className="field" /></label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">Email<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className="field" /></label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="+234" className="field" /></label>
      </div>
      <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
        How can we help?
        <textarea name="message" rows={5} required placeholder="Tell us about your project, programme or partnership idea" className="field resize-y py-3.5" />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <motion.button type="submit" whileTap={{ scale: 0.97 }} className="btn bright min-h-[52px] px-7 text-base">
          Send message
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="btn-arrow"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </motion.button>
        <a href={CONTACT.whatsappHref} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-[#9CC6FF] hover:text-white">
          Or chat on WhatsApp →
        </a>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.p
            role="status"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="m-0 rounded-xl bg-[#0B1B3D] px-4 py-3 text-sm text-[#C9D3E6]"
          >
            Your email app should now be open with your message ready to send. If it didn&apos;t open, email us at{" "}
            <a className="text-[#9CC6FF]" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </motion.p>
        )}
      </AnimatePresence>
    </motion.form>
  );
}
