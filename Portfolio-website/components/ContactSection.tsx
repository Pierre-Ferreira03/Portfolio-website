"use client";

import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div
            className="rounded-3xl p-12 md:p-20 relative overflow-hidden"
            style={{
              background: "var(--fg)",
              color: "var(--bg)",
            }}
          >
            {/* Background decoration */}
            <div
              className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 -translate-y-1/2 translate-x-1/3 pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)" }}
            />

            <div className="relative z-10 max-w-2xl">
              <p
                className="text-xs font-medium uppercase tracking-widest mb-6 opacity-50"
                style={{ fontFamily: "var(--font-inter)", letterSpacing: "0.12em" }}
              >
                Get In Touch
              </p>

              <h2
                className="font-display font-semibold text-4xl md:text-6xl mb-6 leading-none"
                style={{ letterSpacing: "-0.02em", color: "var(--bg)" }}
              >
                Let&apos;s build something
                <br />
                meaningful.
              </h2>

              <p
                className="text-base mb-10 opacity-70 max-w-md leading-relaxed"
                style={{ fontFamily: "var(--font-inter)", color: "var(--bg)" }}
              >
                Open to internships, junior design roles, and freelance projects.
                If you&apos;re working on something worth solving — let&apos;s talk.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:pierref.anco@gmail.com"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: "var(--bg)",
                    color: "var(--fg)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Email Me
                </a>
                <a
                  href="https://www.linkedin.com/in/pierre-ferreira-98a995363/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: "transparent",
                    color: "var(--bg)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  LinkedIn
                </a>
                <a
                  href="https://contra.com/pierre_ferreira_w77gssmg?r=pierre_ferreira_w77gssmg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: "transparent",
                    color: "var(--bg)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  Contra
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
