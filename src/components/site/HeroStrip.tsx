"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { EASE } from "./motion";

type Img = { src: string; alt: string };

/* Home hero photo band: panels rise in one by one, drift with scroll, and the "Watch our story" pill pulses. */
export default function HeroStrip({ images, storyHref = "/about" }: { images: Img[]; storyHref?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const yB = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <motion.div
      ref={ref}
      className="relative grid grid-cols-2 gap-1.5 overflow-hidden rounded-[28px] bg-navy lg:grid-cols-4"
      initial={{ clipPath: "inset(10% 4% 0% 4% round 28px)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
      transition={{ duration: 1.2, ease: EASE, delay: 0.45 }}
    >
      {images.map((im, i) => (
        <div key={im.src} className="relative h-[220px] overflow-hidden sm:h-[320px] lg:h-[440px]">
          <motion.img
            src={im.src}
            alt={im.alt}
            className="absolute inset-0 h-[115%] w-full object-cover"
            style={{ y: i % 2 ? yB : yA, top: "-7.5%" }}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.55 + i * 0.12 }}
          />
        </div>
      ))}

      <motion.div
        className="absolute bottom-4 left-4 sm:bottom-7 sm:left-7"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 1.2 }}
      >
        <Link
          href={storyHref}
          aria-label="Play our story"
          className="group flex min-h-14 items-center gap-3.5 rounded-full bg-white py-1.5 pl-2 pr-6 text-[15px] font-semibold text-navy shadow-[0_10px_40px_-10px_rgba(0,0,0,.4)] transition-transform duration-300 hover:scale-[1.03] hover:text-navy"
        >
          <span className="relative grid h-11 w-11 place-items-center rounded-full bg-bright">
            <span className="pulse-ring absolute inset-0 rounded-full bg-bright" aria-hidden="true" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff" aria-hidden="true" className="relative transition-transform duration-300 group-hover:scale-110">
              <path d="M7 4l13 8-13 8z" />
            </svg>
          </span>
          Watch our story · 1:30
        </Link>
      </motion.div>
    </motion.div>
  );
}
