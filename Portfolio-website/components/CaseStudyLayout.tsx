"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import FadeIn from "./FadeIn";

interface Project {
  name: string;
  tagline: string;
  category: string;
  image: string;
  year: string;
  duration: string;
  role: string;
  team: string;
  tools: string[];
  overview: { problem: string; background: string; solution: string };
  research: { insights: string[]; painPoints: string[] };
  persona: { name: string; age: number; location: string; role: string; quote: string; background: string };
  decisions: { num: string; title: string; description: string }[];
  colorPalette: { name: string; hex: string; role: string }[];
  reflections: { num: string; title: string; description: string }[];
  nextProject: { name: string; href: string };
}

function ReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setPct(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div
      className="fixed top-0 left-0 z-[60] h-0.5 transition-all duration-75"
      style={{ width: `${pct}%`, background: "var(--accent-blue)" }}
    />
  );
}

export default function CaseStudyLayout({ project }: { project: Project }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <article style={{ background: "var(--bg)" }}>
      <ReadingProgress />

      {/* ── Hero ───────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden flex flex-col justify-end"
        style={{ minHeight: "85vh", paddingTop: "64px" }}
      >
        <motion.div className="absolute inset-0 z-0" style={{ y: imgY }}>
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover object-top"
            priority
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.88) 100%)",
            }}
          />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 pt-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="text-xs font-medium uppercase mb-5 opacity-55"
              style={{ color: "#fff", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
            >
              {project.category}
            </p>
            <h1
              className="font-display font-semibold leading-none mb-5"
              style={{
                fontSize: "clamp(3rem, 8vw, 7rem)",
                color: "#fff",
                letterSpacing: "-0.025em",
                lineHeight: 1.02,
              }}
            >
              {project.name}.
            </h1>
            <p
              className="text-base md:text-lg max-w-xl opacity-75"
              style={{ color: "#fff", fontFamily: "var(--font-body)", lineHeight: 1.6 }}
            >
              {project.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Meta bar ───────────────────────────────────── */}
      <section
        className="py-10 px-6"
        style={{
          background: "var(--bg-alt)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Duration", value: project.duration },
              { label: "Role", value: project.role },
              { label: "Team", value: project.team },
              { label: "Year", value: project.year },
            ].map((m) => (
              <div key={m.label}>
                <p
                  className="text-[10px] uppercase font-medium mb-1.5"
                  style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }}
                >
                  {m.label}
                </p>
                <p
                  className="font-display font-medium text-sm"
                  style={{ color: "var(--fg)" }}
                >
                  {m.value}
                </p>
              </div>
            ))}
          </div>
          {/* Tools */}
          <div className="mt-8 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
            <p
              className="text-[10px] uppercase font-medium mb-3"
              style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }}
            >
              Tools
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((t) => (
                <span
                  key={t}
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    background: "var(--card-bg)",
                    border: "1px solid var(--border)",
                    color: "var(--fg-secondary)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 Overview ────────────────────────────────── */}
      <section className="py-20 md:py-28 px-6" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <FadeIn className="lg:col-span-4">
              <p
                className="text-[11px] uppercase font-medium mb-4"
                style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
              >
                01 — Overview
              </p>
              <h2
                className="font-display font-semibold text-3xl md:text-4xl"
                style={{ color: "var(--fg)", letterSpacing: "-0.015em" }}
              >
                The problem worth solving.
              </h2>
            </FadeIn>

            <div className="lg:col-span-8 space-y-6">
              <FadeIn delay={0.1}>
                <div
                  className="p-7 rounded-2xl"
                  style={{ background: "var(--bg-alt)", border: "1px solid var(--border)" }}
                >
                  <p
                    className="text-[10px] uppercase font-medium mb-3"
                    style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }}
                  >
                    Problem Statement
                  </p>
                  <p
                    className="text-lg leading-relaxed font-display font-medium"
                    style={{ color: "var(--fg)", letterSpacing: "-0.01em" }}
                  >
                    {project.overview.problem}
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
                >
                  {project.overview.background}
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
                >
                  <strong style={{ color: "var(--fg)" }}>Solution — </strong>
                  {project.overview.solution}
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 Research ────────────────────────────────── */}
      <section
        className="py-20 md:py-28 px-6"
        style={{
          background: "var(--bg-alt)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-14">
            <p
              className="text-[11px] uppercase font-medium mb-4"
              style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
            >
              02 — Research
            </p>
            <h2
              className="font-display font-semibold text-3xl md:text-4xl"
              style={{ color: "var(--fg)", letterSpacing: "-0.015em" }}
            >
              What the research found.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {project.research.insights.map((insight, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div
                  className="p-6 rounded-2xl h-full"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                >
                  <p
                    className="text-xs font-medium mb-3"
                    style={{ color: "var(--accent-blue)", fontFamily: "var(--font-body)" }}
                  >
                    Insight {String(i + 1).padStart(2, "0")}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
                  >
                    {insight}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <h3
              className="font-display font-semibold text-xl mb-5"
              style={{ color: "var(--fg)", letterSpacing: "-0.01em" }}
            >
              Pain Points
            </h3>
            <div className="space-y-3">
              {project.research.painPoints.map((point, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 rounded-xl"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                >
                  <span
                    className="text-xs font-medium shrink-0 mt-0.5 tabular-nums"
                    style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
                  >
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 03 Persona ─────────────────────────────────── */}
      <section className="py-20 md:py-28 px-6" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-14">
            <p
              className="text-[11px] uppercase font-medium mb-4"
              style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
            >
              03 — Define
            </p>
            <h2
              className="font-display font-semibold text-3xl md:text-4xl"
              style={{ color: "var(--fg)", letterSpacing: "-0.015em" }}
            >
              The identified user.
            </h2>
          </FadeIn>

          <FadeIn>
            <div
              className="rounded-3xl overflow-hidden"
              style={{ border: "1px solid var(--border)" }}
            >
              <div className="p-8 md:p-12" style={{ background: "var(--bg-alt)" }}>
                {/* Header */}
                <div className="flex items-start gap-5 mb-8">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center font-display font-semibold text-lg shrink-0"
                    style={{ background: "var(--fg)", color: "var(--bg)" }}
                  >
                    {project.persona.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <h3
                      className="font-display font-semibold text-xl mb-1"
                      style={{ color: "var(--fg)" }}
                    >
                      {project.persona.name}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)" }}
                    >
                      {project.persona.age} · {project.persona.location} · {project.persona.role}
                    </p>
                  </div>
                </div>

                {/* Quote */}
                <blockquote
                  className="text-xl md:text-2xl font-display font-medium mb-7 pl-5"
                  style={{
                    color: "var(--fg)",
                    borderLeft: "3px solid var(--accent-blue)",
                    letterSpacing: "-0.015em",
                    lineHeight: 1.3,
                  }}
                >
                  &ldquo;{project.persona.quote}&rdquo;
                </blockquote>

                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
                >
                  {project.persona.background}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 04 Design Decisions ────────────────────────── */}
      <section
        className="py-20 md:py-28 px-6"
        style={{
          background: "var(--bg-alt)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-14">
            <p
              className="text-[11px] uppercase font-medium mb-4"
              style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
            >
              04 — Design
            </p>
            <h2
              className="font-display font-semibold text-3xl md:text-4xl"
              style={{ color: "var(--fg)", letterSpacing: "-0.015em" }}
            >
              The key decisions.
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {project.decisions.map((d, i) => (
              <FadeIn key={d.num} delay={i * 0.06}>
                <div
                  className="p-7 rounded-2xl"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className="font-display font-semibold text-2xl shrink-0 leading-none tabular-nums"
                      style={{ color: "var(--border)" }}
                    >
                      {d.num}
                    </span>
                    <div>
                      <h3
                        className="font-display font-semibold text-lg mb-2"
                        style={{ color: "var(--fg)", letterSpacing: "-0.01em" }}
                      >
                        {d.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
                      >
                        {d.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 Visual Design ───────────────────────────── */}
      <section className="py-20 md:py-28 px-6" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-14">
            <p
              className="text-[11px] uppercase font-medium mb-4"
              style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
            >
              05 — Visual Design
            </p>
            <h2
              className="font-display font-semibold text-3xl md:text-4xl"
              style={{ color: "var(--fg)", letterSpacing: "-0.015em" }}
            >
              The visual language.
            </h2>
          </FadeIn>

          {/* Colour palette */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-16">
            {project.colorPalette.map((color, i) => (
              <FadeIn key={color.name} delay={i * 0.05}>
                <div className="space-y-2">
                  <div
                    className="aspect-square rounded-xl w-full"
                    style={{ background: color.hex, border: "1px solid var(--border)" }}
                  />
                  <p className="font-display font-medium text-xs" style={{ color: "var(--fg)" }}>
                    {color.name}
                  </p>
                  <p className="text-[11px]" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)" }}>
                    {color.hex}
                  </p>
                  <p className="text-[11px]" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)" }}>
                    {color.role}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Full case study image */}
          <FadeIn>
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid var(--border)" }}
            >
              <Image
                src={project.image}
                alt={`${project.name} full case study`}
                width={1400}
                height={900}
                className="w-full h-auto"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 06 Reflections ─────────────────────────────── */}
      <section
        className="py-20 md:py-28 px-6"
        style={{
          background: "var(--bg-alt)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-14">
            <p
              className="text-[11px] uppercase font-medium mb-4"
              style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
            >
              06 — Outcomes
            </p>
            <h2
              className="font-display font-semibold text-3xl md:text-4xl"
              style={{ color: "var(--fg)", letterSpacing: "-0.015em" }}
            >
              What I learned.
              <br />
              <span style={{ color: "var(--fg-muted)" }}>What comes next.</span>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.reflections.map((r, i) => (
              <FadeIn key={r.num} delay={i * 0.07}>
                <div
                  className="p-7 rounded-2xl h-full"
                  style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                >
                  <p
                    className="text-[10px] font-medium mb-3 uppercase"
                    style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }}
                  >
                    Reflection {r.num}
                  </p>
                  <h3
                    className="font-display font-semibold text-base mb-3"
                    style={{ color: "var(--fg)" }}
                  >
                    {r.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
                  >
                    {r.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Next project ───────────────────────────────── */}
      <section className="py-20 md:py-28 px-6" style={{ background: "var(--bg)" }}>
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <p
              className="text-[11px] uppercase font-medium mb-6"
              style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
            >
              Next Project
            </p>
            <Link href={project.nextProject.href}>
              <motion.span
                className="font-display font-semibold block"
                style={{
                  fontSize: "clamp(2.5rem, 7vw, 6rem)",
                  color: "var(--fg)",
                  letterSpacing: "-0.025em",
                  lineHeight: 1,
                }}
                whileHover={{ opacity: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                {project.nextProject.name} →
              </motion.span>
            </Link>
          </FadeIn>
        </div>
      </section>
    </article>
  );
}
