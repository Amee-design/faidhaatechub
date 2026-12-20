"use client";

import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { PROJECTS } from "@/lib/site-data";
import { EASE } from "./motion";
import { ArrowUpRight } from "./icons";

const CATS = ["All", "Healthcare", "Technology", "Education", "Agriculture", "Creative", "Community"] as const;

/* Case-study grid with sector filter; cards re-flow and fade when the filter changes. */
export default function ProjectGrid() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const list = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);

  return (
    <>
      <div className="mb-9 flex flex-wrap items-center justify-between gap-5 border-b border-line-2 pb-6">
        <h2 className="m-0 font-bold tracking-[-0.04em]" style={{ fontSize: "clamp(30px,3vw,44px)" }}>Case studies</h2>
        <LayoutGroup id="filters">
          <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
            {CATS.map((c) => {
              const on = c === cat;
              const n = c === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCat(c)}
                  className="relative min-h-11 cursor-pointer rounded-full border-0 bg-[#F1F4FA] px-[18px] text-sm font-medium transition-colors duration-300 hover:bg-[#E3E9F6]"
                  style={{ color: on ? "#fff" : "#102653" }}
                >
                  {on && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  <span className="relative">{c} ({n})</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <motion.div layout className="grid gap-x-7 gap-y-12" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(360px,100%),1fr))" }}>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.article
              layout
              key={p.title}
              className="card flex flex-col gap-[18px]"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
            >
              <div className="relative overflow-hidden rounded-[22px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.alt} loading="lazy" className="card-img block aspect-[4/3] w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy">
                  {p.status === "Active" && <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#1DB46A] align-middle" aria-hidden="true" />}
                  {p.status}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-ink-muted">
                <span className="rounded-full bg-[#EAF2FE] px-3 py-1.5 font-semibold text-royal">{p.cat}</span>
                <span>{p.partner} · {p.year}</span>
              </div>
              <h3 className="m-0 text-[28px] font-semibold leading-[1.12] tracking-[-0.025em]">{p.title}</h3>
              <p className="m-0 text-base leading-[1.55] text-ink-2">{p.desc}</p>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
                <span className="text-[15px] font-semibold">{p.impact}</span>
                <Link href="/contact" className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold">
                  Read case study
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
