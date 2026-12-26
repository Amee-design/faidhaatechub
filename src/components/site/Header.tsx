"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "./motion";

export const NAV = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Courses", href: "/courses" },
  { label: "Impact", href: "/impact" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line transition-shadow duration-300"
      style={{
        background: "rgba(255,255,255,.94)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: scrolled ? "0 8px 30px -12px rgba(16,38,83,.18)" : "none",
      }}
    >
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
        className="overflow-hidden bg-navy text-center text-[13px] text-[#E6ECF8]"
      >
        <div className="px-5 py-2.5">
          25,000+ young people trained across 12 states · Now welcoming investors and strategic partners ·{" "}
          <Link href="/contact" className="font-semibold text-[#9CC6FF] hover:text-white">
            Talk to us →
          </Link>
        </div>
      </motion.div>

      <nav className="wrap flex items-center justify-between gap-6 py-3.5" aria-label="Main">
        <Link href="/" aria-label="Faidhaa Innovation Hub home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.png" alt="Faidhaa Innovation Hub" className="block h-12 w-auto" />
        </Link>

        <div className="hidden gap-2 md:flex">
          {NAV.map((n) => {
            const active = pathname?.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className="pill relative" aria-current={active ? "page" : undefined}>
                {n.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn hidden sm:inline-flex">
            Partner with us
          </Link>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-full bg-[#F1F4FA] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#102653" strokeWidth="2" aria-hidden="true">
              <motion.path animate={{ d: open ? "M6 6l12 12" : "M4 8h16" }} transition={{ duration: 0.3 }} />
              <motion.path animate={{ d: open ? "M6 18L18 6" : "M4 16h16" }} transition={{ duration: 0.3 }} />
            </svg>
          </button>
        </div>
      </nav>

      {/* scroll progress */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[-1px] left-0 right-0 h-[2px] origin-left"
        style={{ scaleX: scrollYProgress, background: "linear-gradient(90deg,#0875F5,#0845B5,#5720D5)" }}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute inset-x-0 top-full z-30 h-[calc(100dvh-100%)] overflow-y-auto bg-white md:hidden"
          >
            <motion.ul
              className="wrap flex flex-col gap-2 pt-8"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
            >
              {[{ label: "Home", href: "/" }, ...NAV].map((n) => (
                <motion.li key={n.href} variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                  <Link
                    href={n.href}
                    className="block border-b border-line py-4 text-[36px] font-bold tracking-[-0.04em] text-navy"
                    aria-current={pathname === n.href ? "page" : undefined}
                  >
                    {n.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }} className="pt-6">
                <Link href="/contact" className="btn">
                  Partner with us
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
