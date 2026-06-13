"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";

const skills = {
  UX: ["User Research", "User Interviews", "Personas", "Journey Mapping", "Information Architecture", "Usability Testing"],
  UI: ["Wireframing", "Prototyping", "Design Systems", "Visual Design", "Interaction Design", "Responsive Design"],
  Tools: ["Figma", "FigJam", "Adobe Creative Suite", "Midjourney", "Framer"],
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 md:py-32"
      style={{
        background: "var(--bg-alt)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <FadeIn className="mb-16 md:mb-20">
          <p
            className="text-xs font-medium uppercase tracking-widest mb-4"
            style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
          >
            About Me
          </p>
          <h2
            className="font-display font-semibold text-4xl md:text-5xl"
            style={{ color: "var(--fg)", letterSpacing: "-0.025em" }}
          >
            Human-centered,
            <br />
            <span style={{ color: "var(--fg-muted)" }}>research-driven.</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20">

          {/* Bio column */}
          <FadeIn>
            <div className="space-y-6">
              {/* Avatar */}
              <div
                className="w-16 h-16 rounded-full overflow-hidden mb-8 relative"
                style={{ border: "1px solid var(--border)" }}
              >
                <Image src="/pierre.jpg" alt="Pierre Ferreira" fill className="object-cover" />
              </div>

              <p
                className="text-lg leading-relaxed"
                style={{ color: "var(--fg)", fontFamily: "var(--font-body)", fontWeight: 400 }}
              >
                I&apos;m Pierre — a UX/UI designer who believes the best design work happens before any screen is drawn.
                In the decisions about who a product is actually for, and what problem it&apos;s actually solving.
              </p>

              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
              >
                My work spans mobile apps, web platforms, and brand-led design systems across healthcare, culture,
                and high-stakes physical activities — always grounded in research rather than assumptions.
              </p>

              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--fg-secondary)", fontFamily: "var(--font-body)" }}
              >
                What drives me is the gap between capable and ready — designing systems that help people navigate
                complexity with confidence.
              </p>

              {/* Stats */}
              <div
                className="grid grid-cols-3 gap-4 pt-6"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                {[
                  { num: "3", label: "Case Studies" },
                  { num: "2024", label: "Active" },
                  { num: "100%", label: "Research-led" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-display font-semibold text-2xl mb-1" style={{ color: "var(--fg)" }}>
                      {s.num}
                    </p>
                    <p className="text-xs" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)" }}>
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Skills column */}
          <div className="space-y-10">
            {(Object.entries(skills) as [string, string[]][]).map(([group, items], gi) => (
              <FadeIn key={group} delay={0.08 + gi * 0.06}>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-4"
                    style={{ color: "var(--fg-muted)", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
                  >
                    {group === "UX" ? "UX Skills" : group === "UI" ? "UI Skills" : "Tools"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-medium px-4 py-2 rounded-full"
                        style={{
                          background: "var(--card-bg)",
                          border: "1px solid var(--border)",
                          color: "var(--fg-secondary)",
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
