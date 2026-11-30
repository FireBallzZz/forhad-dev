import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/content";
import { KIND_LABEL, liveLinks } from "@/lib/projects";
import Architecture from "../Architecture";
import Reveal from "../Reveal";
import Spotlight from "../Spotlight";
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

function Featured({ p }: { p: Project }) {
  return (
    <Reveal>
      <Spotlight className="rounded-2xl">
        <Link
          href={`/work/${p.slug}`}
          className="group grid gap-8 rounded-2xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-line-strong sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10"
        >
          <div className="flex flex-col">
            <Meta p={p} />
            <h3 className="mt-4 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-text sm:text-[34px]">{p.title}</h3>
            <p className="mt-2 text-[16px] text-accent">{p.tagline}</p>
            <p className="mt-4 text-[15px] leading-[25px] text-text-2">{p.study.problem}</p>
            <div className="mt-6">
              <Stack items={p.stack} />
            </div>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[14px] font-medium text-text">
              Read the case study
              <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
          <div className="rounded-xl border border-line bg-bg/60 p-4 sm:p-5">
            <p className="mb-4 font-mono text-[12px] text-muted">system · data flow</p>
            <Architecture nodes={p.study.architecture} accent={p.accent} compact />
          </div>
        </Link>
      </Spotlight>
    </Reveal>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  const live = liveLinks(p).find((l) => l.label === "Live");
  return (
    <Reveal delay={(i % 3) * 0.06} className="h-full">
      <Spotlight className="h-full rounded-2xl">
        <Link
          href={`/work/${p.slug}`}
          className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-line-strong"
        >
          <div className="flex items-center justify-between">
            <Meta p={p} />
            {live && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">Live</span>}
          </div>
          <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.01em] text-text">{p.title}</h3>
          <p className="mt-1 text-[14px] text-text-2">{p.tagline}</p>
          <p className="mt-3 line-clamp-3 text-[14px] leading-[22px] text-muted">{p.summary}</p>
          <div className="mt-5">
            <Stack items={p.stack.slice(0, 4)} />
          </div>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-medium text-text">
            Case study
            <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </Spotlight>
    </Reveal>
  );
}

export default function Work() {
  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-32 sm:px-8">
      <SectionHeading
        index="01"
        eyebrow="Selected work"
        id="work-title"
        title="Things I've designed, built and shipped"
        description="Each project has a short case study: the problem, how I approached it, the architecture and what I'd do next."
      />
      <Featured p={featured} />
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Card key={p.slug} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
