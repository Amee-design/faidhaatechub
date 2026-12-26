"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/site-data";
import { EASE } from "./motion";

export default function ProposalForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const subject = "Corporate Training & Technology Solutions Enquiry";
    const body = [
      `Organisation: ${get("organisation")}`,
      `Contact Person: ${get("contactPerson")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Training or Technology Service Required: ${get("service")}`,
      `Number of Participants (if applicable): ${get("participants")}`,
      `Preferred Location / Delivery Mode: ${get("delivery")}`,
      `Expected Timeline: ${get("timeline")}`,
      `Additional Requirements: ${get("requirements")}`,
      "",
      "We would like to request a customised proposal from Faidhaa Innovation Hub.",
    ].join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      className="flex flex-col gap-[22px] rounded-[28px] bg-navy text-white"
      style={{ padding: "clamp(28px,4vw,52px)" }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.85, ease: EASE }}
    >
      <div className="flex flex-col gap-2">
        <span className="eyebrow" style={{ color: "#9CC6FF" }}>
          Corporate Enquiry
        </span>
        <h3
          className="m-0 font-bold tracking-[-0.03em]"
          style={{ fontSize: "clamp(26px,2.6vw,38px)" }}
        >
          Request for Corporate Training or Technical Proposal
        </h3>
        <p className="m-0 text-sm text-[#C9D3E6]">
          Subject: Corporate Training &amp; Technology Solutions Enquiry
        </p>
      </div>

      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}
      >
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
          Organisation
          <input
            name="organisation"
            type="text"
            required
            autoComplete="organization"
            placeholder="Company, NGO or institution"
            className="field"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
          Contact Person
          <input
            name="contactPerson"
            type="text"
            required
            autoComplete="name"
            placeholder="Full name"
            className="field"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@organisation.org"
            className="field"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234"
            className="field"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
          Training or Technology Service Required
          <input
            name="service"
            type="text"
            required
            placeholder="e.g. AI upskilling, custom LMS, data analytics"
            className="field"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
          Number of Participants (if applicable)
          <input
            name="participants"
            type="text"
            placeholder="e.g. 25 staff"
            className="field"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
          Preferred Location / Delivery Mode
          <input
            name="delivery"
            type="text"
            placeholder="Online / Physical / Hybrid + city"
            className="field"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
          Expected Timeline
          <input
            name="timeline"
            type="text"
            placeholder="e.g. Q1 2027 or 4 weeks"
            className="field"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-[#C9D3E6]">
        Additional Requirements
        <textarea
          name="requirements"
          rows={4}
          placeholder="Any specific goals, tools, accessibility needs or scope details"
          className="field resize-y py-3.5"
        />
      </label>

      <p className="m-0 text-sm text-[#C9D3E6]">
        We would like to request a customised proposal from Faidhaa Innovation Hub.
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <motion.button
          type="submit"
          whileTap={{ scale: 0.97 }}
          className="btn bright min-h-[52px] px-7 text-base"
        >
          Request proposal
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className="btn-arrow"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </motion.button>
        <a
          href={CONTACT.whatsappHref}
          className="inline-flex min-h-11 items-center text-[15px] font-semibold text-[#9CC6FF] hover:text-white"
        >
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
            Your email app should now be open with your proposal request ready to send. If it did not open, email us at{" "}
            <a className="text-[#9CC6FF]" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            .
          </motion.p>
        )}
      </AnimatePresence>
    </motion.form>
  );
}
