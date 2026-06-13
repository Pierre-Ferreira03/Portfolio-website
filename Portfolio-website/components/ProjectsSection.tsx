"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";

const projects = [
  {
    id: "mountain-mentor",
    name: "Mountain Mentor",
    category: "UX/UI Design · Mobile App",
    description:
      "A mentorship platform for free solo climbers built around one question: when are you actually ready for the next level?",
    image: "/mountain-mentor.jpg",
    year: "2024",
    tags: ["Mobile", "UX Research", "Design System"],
    overlayColor: "#0F1114",
    aspect: "4/3" as const,
  },
  {
    id: "africa-joe",
    name: "Africa Joe",
    category: "UX/UI Design · Web Platform",
    description:
      "Bridging ancestral heritage and modern streetwear through a digital-first design ecosystem. A Neo-African Maximalist interface built for a brand design competition.",
    image: "/africa-joe.jpg",
    year: "2024",
    tags: ["Web", "Brand Design", "Cultural UX"],
    overlayColor: "#1A0F00",
    aspect: "16/9" as const,
  },
  {
    id: "medi-journey",
    name: "MediJourney",
    category: "UX/UI Design · Mobile App",
    description:
      "A patient-centred mobile app that streamlines the hospital experience from check-in to discharge — reducing anxiety through transparency.",
    image: "/medi-journey.jpg",
    year: "2024",
    tags: ["Mobile", "Healthcare UX", "Wayfinding"],
    overlayColor: "#000D2E",
    aspect: "16/9" as const,
  },
];

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--fg)" }}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function ProjectCard({ project, large = false }: { project: typeof projects[0]; large?: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href={`/projects/${project.id}`} className="block group">
      <article
        className="relative overflow-hidden rounded-2xl cursor-pointer h-full"
        style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image */}
        <div
          className="relative overflow-hidden w-full"
          style={{ aspectRatio: large ? "4/3" : "16/9" }}
        >
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to bottom, transparent 30%, ${project.overlayColor}88)`,
            }}
          />
        </div>

        {/* Content */}
        <div className="p-6 md:p-7">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p
                className="text-[11px] font-medium uppercase mb-1.5"
                style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }}
              >
                {project.category}
              </p>
              <h3
                className="font-display font-semibold text-xl md:text-2xl"
                style={{ color: "var(--fg)", letterSpacing: "-0.015em" }}
              >
                {project.name}
              </h3>
            </div>
            <motion.div
              className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5"
              style={{ background: "var(--bg-alt)", border: "1px solid var(--border)" }}
              animate={{ rotate: hovered ? -45 : 0 }}
              transition={{ duration: 0.25 }}
            >
              <ArrowIcon />
            </motion.div>
          </div>

          <p
            className="text-sm leading-relaxed mb-5"
            style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
          >
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  background: "var(--bg-alt)",
                  color: "var(--fg-secondary)",
                  border: "1px solid var(--border)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {tag}
              </span>
            ))}
            <span
              className="text-xs ml-auto"
              style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)" }}
            >
              {project.year}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

function ProjectListRow({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <FadeIn delay={index * 0.06}>
      <Link href={`/projects/${project.id}`} className="block">
        <div
          className="relative flex items-center gap-5 py-5 md:py-7 cursor-pointer"
          style={{ borderBottom: "1px solid var(--border)" }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Number */}
          <span
            className="text-xs font-medium w-7 shrink-0 tabular-nums"
            style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Name */}
          <h3
            className="font-display font-semibold flex-1 leading-none transition-colors duration-300"
            style={{
              fontSize: "clamp(1.6rem, 3.8vw, 3.2rem)",
              color: hovered ? "var(--fg)" : "var(--fg-secondary)",
              letterSpacing: "-0.02em",
            }}
          >
            {project.name}
          </h3>

          {/* Category — desktop only, fade in on hover */}
          <span
            className="hidden md:block text-sm shrink-0 transition-all duration-300"
            style={{
              color: "var(--fg-muted)",
              fontFamily: "var(--font-body)",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateX(0)" : "translateX(8px)",
            }}
          >
            {project.category}
          </span>

          {/* Arrow */}
          <motion.div
            className="shrink-0"
            animate={{ x: hovered ? 0 : -6, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--fg)" }}>
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.div>

          {/* Hover image preview — large screens */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.18 }}
                className="absolute right-14 top-1/2 -translate-y-1/2 w-32 h-20 rounded-xl overflow-hidden z-10 hidden lg:block"
                style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.18)" }}
              >
                <Image src={project.image} alt={project.name} fill className="object-cover object-top" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Link>
    </FadeIn>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-32" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <FadeIn className="mb-16 md:mb-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p
                className="text-[11px] font-medium uppercase mb-4"
                style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
              >
                Selected Work
              </p>
              <h2
                className="font-display font-semibold text-4xl md:text-5xl"
                style={{ color: "var(--fg)", letterSpacing: "-0.025em" }}
              >
                Case Studies
              </h2>
            </div>
            <p
              className="text-sm max-w-xs md:text-right"
              style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)" }}
            >
              Three projects spanning mobile apps, web platforms, and brand-led design systems.
            </p>
          </div>
        </FadeIn>

        {/* Card grid — Mountain Mentor large left, Africa Joe + MediJourney stacked right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <FadeIn delay={0}>
            <ProjectCard project={projects[0]} large />
          </FadeIn>
          <div className="flex flex-col gap-5">
            <FadeIn delay={0.08}>
              <ProjectCard project={projects[1]} />
            </FadeIn>
            <FadeIn delay={0.14}>
              <ProjectCard project={projects[2]} />
            </FadeIn>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-24 md:mt-32 mb-14" style={{ borderTop: "1px solid var(--border)" }} />

        {/* List label */}
        <FadeIn className="mb-2">
          <p
            className="text-[11px] font-medium uppercase"
            style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
          >
            All Projects
          </p>
        </FadeIn>

        {/* Interactive list */}
        <div style={{ borderTop: "1px solid var(--border)" }}>
          {projects.map((project, i) => (
            <ProjectListRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
