import { experience } from "@/lib/content";
import Reveal from "../Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-32 sm:px-8">
      <SectionHeading index="02" eyebrow="Experience" id="exp-title" title="Where I've done the work" />
      <ol className="relative border-l border-line pl-8 sm:pl-10">
        {experience.map((e, i) => (
          <Reveal as="li" key={e.company} delay={i * 0.08} className="relative pb-14 last:pb-0">
            <span className="absolute -left-[37px] top-1.5 flex h-3 w-3 items-center justify-center sm:-left-[45px]" aria-hidden>
              <span className="h-3 w-3 rounded-full border-2 border-accent bg-bg" />
            </span>
            <div className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-10">
              <div>
                <p className="font-mono text-[13px] text-text-2">{e.period}</p>
                <p className="mt-1 text-[13px] text-muted">{e.location}</p>
              </div>
              <div>
                <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-text">
                  {e.role} <span className="text-text-2">· {e.company}</span>
                </h3>
                <p className="mt-2 text-[15px] leading-[25px] text-text-2">{e.summary}</p>
                <ul className="mt-4 space-y-2">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] leading-[24px] text-text-2">
                      <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[12px] text-muted">{e.stack.join(" · ")}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
