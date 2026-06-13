"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };

  const rise = {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Subtle radial accent — desktop only */}
      <div
        className="absolute inset-0 pointer-events-none hidden md:block"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 78% 48%, rgba(37,99,235,0.055) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28 pb-32">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="max-w-5xl"
        >
          {/* Availability pill */}
          <motion.div variants={rise} className="mb-10">
            <span
              className="inline-flex items-center gap-2 text-xs font-medium px-3.5 py-1.5 rounded-full"
              style={{
                background: "var(--bg-alt)",
                border: "1px solid var(--border)",
                color: "var(--fg-secondary)",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.05em",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={rise}
            className="font-display font-semibold mb-8"
            style={{
              fontSize: "clamp(3rem, 8.5vw, 7.5rem)",
              color: "var(--fg)",
              letterSpacing: "-0.025em",
              lineHeight: 1,
            }}
          >
            Designing clarity
            <br />
            <span style={{ color: "var(--fg-muted)" }}>into</span>
            <br />
            complexity.
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={rise}
            className="text-lg md:text-xl max-w-lg mb-12 leading-relaxed"
            style={{
              color: "var(--fg-secondary)",
              fontFamily: "var(--font-body)",
              fontWeight: 400,
            }}
          >
            UX/UI Designer creating thoughtful digital experiences through
            research, strategy, and human-centered design.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={rise} className="flex flex-wrap gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium"
              style={{
                background: "var(--fg)",
                color: "var(--bg)",
                fontFamily: "var(--font-body)",
              }}
            >
              View Projects
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium"
              style={{
                background: "transparent",
                color: "var(--fg)",
                border: "1px solid var(--border)",
                fontFamily: "var(--font-body)",
              }}
            >
              Contact Me
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            style={{ color: "var(--fg-muted)" }}
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
