import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import { getProject, KIND_LABEL, liveLinks, neighbours } from "@/lib/projects";
import Architecture from "@/components/Architecture";
import Reveal from "@/components/Reveal";
import CoverArt from "@/components/CoverArt";
import ProjectDemo from "@/components/demos/ProjectDemo";
import { hasDemo } from "@/lib/demos";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: `${p.tagline}. ${p.summary}`,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, url: `/work/${p.slug}`, type: "article" },
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-4 border-t border-line py-12 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="font-mono text-[13px] text-muted">{label}</h2>
      <div>{children}</div>
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const nav = neighbours(slug)!;
  const links = liveLinks(p);
  const s = p.study;

  return (
    <article className="mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
      <Link href="/#work" className="inline-flex items-center gap-1.5 text-[14px] text-text-2 transition-colors duration-150 hover:text-text">
        <ArrowLeft size={15} /> All work
      </Link>

      <header className="mt-10">
        <Reveal>
          <p className="flex items-center gap-2 font-mono text-[13px] text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: p.accent }} />
            Case study · {KIND_LABEL[p.kind]} · {p.year}
          </p>
          <h1 className="mt-4 text-[38px] font-semibold leading-[1.06] tracking-[-0.035em] text-text sm:text-[56px]">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-[19px] leading-[30px] text-text-2">{p.summary}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 grid gap-6 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[12px] text-muted">Type</p>
            <p className="mt-1 text-[15px] text-text">{KIND_LABEL[p.kind]}</p>
          </div>
          <div>
            <p className="font-mono text-[12px] text-muted">Stack</p>
            <p className="mt-1 text-[15px] text-text">{p.stack.join(", ")}</p>
          </div>
          <div>
            <p className="font-mono text-[12px] text-muted">Links</p>
            {links.length ? (
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[15px] text-accent hover:underline"
                  >
                    {l.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-[15px] text-muted">Private for now</p>
            )}
          </div>
        </Reveal>
      </header>

      <Reveal delay={0.15} className="mt-8 overflow-hidden rounded-3xl border border-line">
        <CoverArt project={p} className="block aspect-[21/9] w-full" />
      </Reveal>

      <div className="mt-16">
        {hasDemo(p.slug) && (
          <Block label="Try it">
            <ProjectDemo slug={p.slug} accent={p.accent} />
          </Block>
        )}
        <Block label="The problem">
          <p className="text-[17px] leading-[29px] text-text">{s.problem}</p>
        </Block>

        <Block label="Approach">
          <ol className="space-y-4">
            {s.approach.map((a, i) => (
              <li key={a} className="grid grid-cols-[28px_1fr] gap-3 text-[16px] leading-[27px] text-text-2">
                <span className="font-mono text-[13px] leading-[27px] text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {a}
              </li>
            ))}
          </ol>
        </Block>

        <Block label="Architecture">
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            {/* long pipelines read better top-to-bottom */}
            <div className={s.architecture.length > 4 ? "max-w-sm" : undefined}>
              <Architecture nodes={s.architecture} accent={p.accent} compact={s.architecture.length > 4} />
            </div>
          </div>
        </Block>

        <Block label="Challenges">
          <div className="grid gap-4 sm:grid-cols-2">
            {s.challenges.map((c) => (
              <div key={c.title} className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="text-[16px] font-medium text-text">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-[25px] text-text-2">{c.body}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block label="Outcome">
          <p className="text-[17px] leading-[29px] text-text">{s.outcome}</p>
        </Block>

        <Block label="What I'd do next">
          <p className="text-[17px] leading-[29px] text-text-2">{s.next}</p>
        </Block>
      </div>

      <nav aria-label="More case studies" className="mt-10 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
        <Link href={`/work/${nav.prev.slug}`} className="group rounded-2xl border border-line bg-surface p-5 transition-colors duration-150 hover:border-line-strong">
          <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted">
            <ArrowLeft size={13} /> Previous
          </span>
          <span className="mt-2 block text-[16px] font-medium text-text">{nav.prev.title}</span>
        </Link>
        <Link href={`/work/${nav.next.slug}`} className="group rounded-2xl border border-line bg-surface p-5 text-right transition-colors duration-150 hover:border-line-strong">
          <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted">
            Next <ArrowRight size={13} />
          </span>
          <span className="mt-2 block text-[16px] font-medium text-text">{nav.next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
