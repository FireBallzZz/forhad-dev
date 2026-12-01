"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Copy } from "lucide-react";
import { profile, socials } from "@/lib/content";
import Magnetic from "../motion/Magnetic";
import { useUI } from "../Providers";

export default function Contact() {
  const { toast } = useUI();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "0%"]);

  return (
    <section
      ref={ref}
      id="contact"
      aria-labelledby="contact-title"
      className="grain relative isolate mt-32 overflow-hidden border-t border-line"
    >
      <div aria-hidden className="mesh absolute inset-0 -z-10 opacity-80" />
      <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-36">
        <p className="font-mono text-[13px] text-muted">
          <span className="text-accent">04</span> / Contact
        </p>
        <motion.h2
          id="contact-title"
          style={{ scale, x, transformOrigin: "left center" }}
          className="mt-6 font-semibold leading-[0.92] tracking-[-0.05em] text-text"
        >
          <span className="block" style={{ fontSize: "clamp(52px, 10vw, 150px)" }}>
            Let&rsquo;s build
          </span>
          <span className="text-gradient block" style={{ fontSize: "clamp(52px, 10vw, 150px)" }}>
            something real.
          </span>
        </motion.h2>

        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-md text-[17px] leading-[28px] text-text-2">
            I&rsquo;m looking for backend, full-stack or ML engineering roles. Send a note — I reply within a day.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.4}>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="Write"
                className="inline-flex h-14 items-center gap-2 rounded-full bg-accent px-7 text-[16px] font-medium text-on-accent shadow-[0_12px_50px_-12px_var(--accent)] transition-[filter] duration-150 hover:brightness-110"
              >
                Email me <ArrowUpRight size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => {
                  void navigator.clipboard?.writeText(profile.email);
                  toast("Email copied to clipboard");
                }}
                data-cursor="Copy"
                className="glass inline-flex h-14 items-center gap-2 rounded-full border border-line-strong px-6 text-[15px] text-text transition-colors duration-150 hover:border-accent"
                aria-label="Copy email address"
              >
                <Copy size={16} /> {profile.email}
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-8">
          {socials
            .filter((s) => s.href.startsWith("http"))
            .map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
                className="group inline-flex items-baseline gap-2 text-[22px] font-medium tracking-[-0.02em] text-text"
              >
                {s.label}
                <span className="font-mono text-[13px] text-muted">@{s.handle}</span>
                <ArrowUpRight size={18} className="self-center text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
