import { highlights } from "@/lib/content";
import Reveal from "../Reveal";

export default function Highlights() {
  return (
    <section aria-label="Highlights" className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
      <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-line [gap:1px] lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal key={h.label} delay={i * 0.06} className="flex flex-col-reverse bg-surface p-5 sm:p-6">
            <dt className="mt-3">
              <span className="block text-[14px] text-text">{h.label}</span>
              <span className="mt-0.5 block text-[13px] text-muted">{h.detail}</span>
            </dt>
            <dd className="text-[34px] font-semibold leading-none tracking-[-0.03em] text-text tabular-nums">{h.value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
