"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { projects, type Project } from "@/lib/content";
import { KIND_LABEL, liveLinks } from "@/lib/projects";
import { useMedia } from "@/lib/useMedia";
import CoverArt from "../CoverArt";
import Reveal from "../Reveal";
import Spotlight from "../Spotlight";
import ProjectDemo from "../demos/ProjectDemo";
import { hasDemo } from "@/lib/demos";
import SectionHeading from "./SectionHeading";

function Meta({ p }: { p: Project }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[12px] text-muted">
      <span className="h-2 w-2 rounded-full" style={{ background: p.accent }} />
      {KIND_LABEL[p.kind]} · {p.year}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="rounded-md border border-line bg-raised/50 px-2 py-0.5 font-mono text-[11px] text-text-2">
          {s}
        </li>
      ))}
    </ul>
  );
}

/* ---------------- featured: thesis with its live demo ---------------- */

function Featured({ p }: { p: Project }) {
  return (
    <Reveal>
      <Spotlight className="rounded-3xl">
        <div className="grid gap-8 overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <Meta p={p} />
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[12px] font-medium text-accent">Thesis</span>
            </div>
            <h3 className="mt-5 text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-text sm:text-[38px]">{p.title}</h3>
            <p className="mt-3 text-[16px]" style={{ color: p.accent }}>
              {p.tagline}
            </p>
            <p className="mt-4 text-[15px] leading-[25px] text-text-2">{p.study.problem}</p>
            <div className="mt-6">
              <Stack items={p.stack} />
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
              <Link
                href={`/work/${p.slug}`}
                data-cursor="Read"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-text px-5 text-[14px] font-medium text-bg transition-transform duration-150 active:scale-95"
              >
                Read the case study
                <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              {liveLinks(p).map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[14px] text-text-2 hover:text-text">
                  {l.label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 flex items-center gap-2 font-mono text-[12px] text-muted">
              <Play size={12} className="text-accent" /> interactive · move your cursor over it
            </p>
            <ProjectDemo slug={p.slug} accent={p.accent} />
          </div>
        </div>
      </Spotlight>
    </Reveal>
  );
}

/* ---------------- showcase card ---------------- */

function Card({ p, index, total }: { p: Project; index: number; total: number }) {
  const live = liveLinks(p).find((l) => l.label === "Live");
  return (
    <Spotlight className="h-full rounded-3xl">
      <Link
        href={`/work/${p.slug}`}
        data-cursor="View"
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-200 hover:border-line-strong"
      >
        <div className="relative aspect-[5/3] overflow-hidden border-b border-line">
          <CoverArt project={p} className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
          <span className="glass absolute left-4 top-4 rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-text-2">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <div className="absolute right-4 top-4 flex gap-2">
            {hasDemo(p.slug) && (
              <span className="glass rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-text">Interactive demo</span>
            )}
            {live && <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-on-accent">Live</span>}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <Meta p={p} />
          <h3 className="mt-3 text-[24px] font-semibold tracking-[-0.02em] text-text">{p.title}</h3>
          <p className="mt-1 text-[15px] text-text-2">{p.tagline}</p>
          <p className="mt-3 line-clamp-2 text-[14px] leading-[22px] text-muted">{p.summary}</p>
          <div className="mt-5">
            <Stack items={p.stack.slice(0, 4)} />
          </div>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-medium text-text">
            Case study
            <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Spotlight>
  );
}

/* ---------------- pinned horizontal scroll (desktop) ---------------- */

function Horizontal({ items }: { items: Project[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const distMV = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const x = useTransform(() => -p.get() * distMV.get());
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const d = Math.max(0, el.scrollWidth - window.innerWidth + 48);
      distMV.set(d);
      setDist(d);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [distMV]);

  return (
    <div ref={wrap} className="relative mt-6" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex gap-6 pl-[max(1.25rem,calc((100vw-72rem)/2+2rem))] pr-12">
          {items.map((p, i) => (
            <div key={p.slug} className="h-[min(560px,72vh)] w-[min(460px,40vw)] shrink-0">
              <Card p={p} index={i} total={items.length} />
            </div>
          ))}
        </motion.div>
        <div className="mx-auto mt-8 flex w-full max-w-6xl items-center gap-4 px-8">
          <span className="font-mono text-[12px] text-muted">Scroll to explore</span>
          <div className="h-px flex-1 overflow-hidden bg-line">
            <motion.div className="h-full bg-accent" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);
  const desktop = useMedia("(min-width: 1024px)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="Selected work"
          id="work-title"
          title="Things I've designed, built and shipped"
          description="Every project has a case study — problem, approach, architecture and what's next. Three of them have live demos you can play with."
        />
        <Featured p={featured} />
      </div>

      {desktop && !reduce ? (
        <Horizontal items={rest} />
      ) : (
        <div className="mx-auto mt-6 grid max-w-6xl gap-5 px-5 sm:grid-cols-2 sm:px-8">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.06} className="h-full">
              <Card p={p} index={i} total={rest.length} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
