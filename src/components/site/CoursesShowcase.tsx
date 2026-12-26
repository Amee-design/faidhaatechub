"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { CorporateArea, Course } from "@/lib/courses-data";
import { EASE } from "./motion";

export function CourseGrid({ courses }: { courses: Course[] }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div
      className="grid gap-6"
      style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))" }}
    >
      {courses.map((course) => {
        const isOpen = expanded === course.id;
        return (
          <article
            key={course.id}
            id={course.id}
            className="flex flex-col overflow-hidden rounded-[26px] border border-line bg-white transition-shadow duration-500 hover:shadow-[0_24px_60px_-28px_rgba(16,38,83,.32)]"
          >
            <div className="relative overflow-hidden bg-mist">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={course.img}
                alt={course.alt}
                loading="lazy"
                className="block aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {course.number}
              </span>
              <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-sm font-bold text-navy shadow-sm">
                {course.price}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-7">
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[#EAF2FE] px-3 py-1 text-royal">
                  {course.duration}
                </span>
                <span className="rounded-full bg-[#F1F4FA] px-3 py-1 text-ink-2">
                  {course.delivery}
                </span>
              </div>

              <h3 className="m-0 text-[24px] font-bold leading-[1.15] tracking-[-0.025em] text-navy">
                {course.title}
              </h3>

              <p className="m-0 text-[15px] leading-relaxed text-ink-2">
                {course.overview}
              </p>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-4 border-t border-line pt-4">
                      <div>
                        <h4 className="m-0 mb-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-royal">
                          What you will learn
                        </h4>
                        <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm leading-snug text-ink-2">
                          {course.learn.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bright"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl bg-mist p-4 text-sm">
                        <p className="m-0 mb-2 text-ink-2">
                          <strong className="font-semibold text-navy">Practical projects: </strong>
                          {course.projects}
                        </p>
                        <p className="m-0 text-ink-2">
                          <strong className="font-semibold text-navy">Outcome: </strong>
                          {course.outcome}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : course.id)}
                  aria-expanded={isOpen}
                  className="pill cursor-pointer border-0 bg-[#F1F4FA] font-semibold"
                >
                  {isOpen ? "Hide curriculum" : "View curriculum"}
                </button>
                <Link
                  href="/contact?topic=Joining%20a%20cohort"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-royal hover:text-purple"
                >
                  Enrol now →
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function CorporateAreasGrid({ areas }: { areas: CorporateArea[] }) {
  const [openAll, setOpenAll] = useState(false);
  const [openId, setOpenId] = useState<string | null>("01");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="m-0 text-sm text-ink-muted">
          Programmes can be delivered as workshops, short courses, bootcamps or structured workforce development programmes.
        </p>
        <button
          type="button"
          onClick={() => setOpenAll((v) => !v)}
          className="pill cursor-pointer border-0 font-semibold"
        >
          {openAll ? "Collapse all areas" : "Expand all 12 areas"}
        </button>
      </div>

      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))" }}
      >
        {areas.map((area) => {
          const isOpen = openAll || openId === area.number;
          return (
            <div
              key={area.number}
              className="rounded-3xl border border-line bg-white p-6 transition-colors duration-300 hover:border-[#C9D6EE]"
            >
              <button
                type="button"
                onClick={() => {
                  if (openAll) {
                    setOpenAll(false);
                    setOpenId(area.number);
                  } else {
                    setOpenId(openId === area.number ? null : area.number);
                  }
                }}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-start justify-between gap-4 border-0 bg-transparent p-0 text-left"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-sm font-semibold text-royal">
                    {area.number}
                  </span>
                  <h3 className="m-0 text-[19px] font-semibold leading-snug tracking-[-0.015em] text-navy">
                    {area.title}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mist text-base font-semibold text-navy"
                >
                  {isOpen ? "-" : "+"}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <ul className="m-0 mt-4 flex list-none flex-col gap-2 border-t border-line p-0 pt-4 text-sm leading-snug text-ink-2">
                      {area.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bright"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
