"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t py-12 px-6"
      style={{ borderColor: "var(--border)", background: "var(--bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Left */}
          <div>
            <p
              className="font-display font-semibold text-lg tracking-widest uppercase mb-2"
              style={{ color: "var(--fg)" }}
            >
              PIERRE
            </p>
            <p className="text-sm" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-inter)" }}>
              UX/UI Designer · Human-centered design
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-6">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/pierre-ferreira-98a995363/" },
              { label: "Behance", href: "https://www.behance.net/Pierre_Ferreira03" },
              { label: "Contra", href: "https://contra.com/pierre_ferreira_w77gssmg?r=pierre_ferreira_w77gssmg" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium transition-colors hover:opacity-100"
                style={{
                  color: "var(--fg-muted)",
                  fontFamily: "var(--font-inter)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg-muted)")}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div
          className="mt-8 pt-6 flex justify-between items-center border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-inter)" }}>
            © {year} Pierre. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-xs flex items-center gap-2 transition-colors"
            style={{ color: "var(--fg-muted)", fontFamily: "var(--font-inter)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--fg-muted)")}
          >
            Back to top
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
