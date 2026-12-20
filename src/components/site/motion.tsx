"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export const EASE = [0.2, 0.7, 0.2, 1] as const;

/* Fade + rise when the element scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  style,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const staggerParent: Variants = {
  hidden: {},
  show: (gap: number = 0.08) => ({ transition: { staggerChildren: gap } }),
};
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/* Parent that reveals its <StaggerItem> children one after another. */
export function Stagger({
  children,
  className,
  style,
  gap = 0.08,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  gap?: number;
  as?: "div" | "ul";
}) {
  const Comp = as === "ul" ? motion.ul : motion.div;
  return (
    <Comp
      className={className}
      style={style}
      variants={staggerParent}
      custom={gap}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  style,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "li" | "span";
}) {
  const Comp = as === "li" ? motion.li : as === "span" ? motion.span : motion.div;
  return (
    <Comp className={className} style={style} variants={staggerChild}>
      {children}
    </Comp>
  );
}

/* Headline whose words slide up from behind a mask, one after another. */
export function SplitHeading({
  text,
  accent = ".",
  className,
  as = "h1",
  delay = 0.1,
}: {
  text: string;
  accent?: string;
  className?: string;
  as?: "h1" | "h2";
  delay?: number;
}) {
  const words = text.split(" ");
  const Tag = as;
  return (
    <Tag className={className} aria-label={text + accent}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
        <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.08em", marginBottom: "-0.08em" }}>
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.06 }}
          >
            {w}
            {i === words.length - 1 ? <span style={{ color: "#0875F5" }}>{accent}</span> : null}
          </motion.span>
        </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/* Number that counts up from 0 the first time it is seen. Keeps prefix/suffix like "25,000+" or "80%". */
export function CountUp({ value, className, style }: { value: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const target = match ? parseInt(match[2].replace(/,/g, ""), 10) : 0;
  const [shown, setShown] = useState(match ? match[1] + "0" + match[3] : value);
  const mv = useMotionValue(0);

  useEffect(() => {
    if (!match) return;
    if (!inView) return;
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(mv, target, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(match[1] + Math.round(v).toLocaleString("en-US") + match[3]),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <div ref={ref} className={className} style={style} aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </div>
  );
}

/* Image that is uncovered with a clip-path wipe, then drifts slightly with scroll. */
export function RevealImage({
  src,
  alt,
  className,
  imgClassName,
  style,
  imgStyle,
  delay = 0,
  parallax = true,
  radius = 28,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  style?: CSSProperties;
  imgStyle?: CSSProperties;
  delay?: number;
  parallax?: boolean;
  radius?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ["-4%", "4%"] : ["0%", "0%"]);
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ overflow: "hidden", ...style }}
      initial={{ clipPath: `inset(12% 8% 12% 8% round ${radius}px)`, opacity: 0.4 }}
      whileInView={{ clipPath: `inset(0% 0% 0% 0% round ${radius}px)`, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img
        src={src}
        alt={alt}
        className={imgClassName}
        loading="lazy"
        style={{ width: "100%", display: "block", objectFit: "cover", scale: 1.1, y, ...imgStyle }}
      />
    </motion.div>
  );
}

/* Big footer wordmark: letters rise in sequence. */
export function LetterRise({ text, className, style }: { text: string; className?: string; style?: CSSProperties }) {
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{ display: "flex", overflow: "hidden", ...style }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
    >
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block" }}
          variants={{ hidden: { y: "100%" }, show: { y: "0%", transition: { duration: 0.9, ease: EASE } } }}
        >
          {c}
        </motion.span>
      ))}
    </motion.div>
  );
}

/* Horizontal line that draws itself across its container. */
export function DrawLine({ color = "#2A4580", className, style }: { color?: string; className?: string; style?: CSSProperties }) {
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{ height: 1, background: color, transformOrigin: "left", ...style }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: EASE }}
    />
  );
}
