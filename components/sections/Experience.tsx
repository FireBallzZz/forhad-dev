"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/lib/content";
import Reveal from "../Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.5"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="experience" aria-labelledby="exp-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-32 sm:px-8">
      <SectionHeading index="02" eyebrow="Experience" id="exp-title" title="Where I've done the work" />
      <ol ref={ref} className="relative pl-8 sm:pl-10">
        <span className="absolute bottom-0 left-[5px] top-0 w-px bg-line" aria-hidden />
        <motion.span
          className="absolute left-[5px] top-0 h-full w-px origin-top bg-gradient-to-b from-accent to-[#a78bfa]"
          style={{ scaleY: fill }}
          aria-hidden
        />
        {experience.map((e, i) => (
          <Reveal as="li" key={e.company} delay={i * 0.08} className="relative pb-16 last:pb-0">
            <span className="absolute -left-8 top-1 flex h-3 w-3 sm:-left-10" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-30" />
              <span className="relative h-3 w-3 rounded-full border-2 border-accent bg-bg" />
            </span>
            <div className="grid gap-3 rounded-3xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-line-strong md:grid-cols-[200px_1fr] md:gap-10 md:p-8">
              <div>
                <p className="font-mono text-[13px] text-accent">{e.period}</p>
                <p className="mt-1 text-[13px] text-muted">{e.location}</p>
              </div>
              <div>
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-text">
                  {e.role} <span className="text-text-2">· {e.company}</span>
                </h3>
                <p className="mt-2 text-[15px] leading-[25px] text-text-2">{e.summary}</p>
                <ul className="mt-4 space-y-2">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] leading-[24px] text-text-2">
                      <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {e.stack.map((s) => (
                    <li key={s} className="rounded-md border border-line bg-raised/50 px-2 py-0.5 font-mono text-[11px] text-text-2">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
