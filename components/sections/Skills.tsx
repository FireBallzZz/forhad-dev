import { projects, experience, skills } from "@/lib/content";
import Reveal from "../Reveal";
import SectionHeading from "./SectionHeading";

const ALIASES: Record<string, string[]> = {
  "REST API design": ["REST"],
  "LLM integration": ["LLM API"],
};

/** How many projects/roles used a skill — derived from content, never typed by hand. */
function usage(skill: string) {
  const names = [skill, ...(ALIASES[skill] ?? [])].map((s) => s.toLowerCase());
  const hit = (list: string[]) => list.some((t) => names.includes(t.toLowerCase()));
  return projects.filter((p) => hit(p.stack)).length + experience.filter((e) => hit(e.stack)).length;
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-32 sm:px-8">
      <SectionHeading
        index="03"
        eyebrow="Skills"
        id="skills-title"
        title="The toolbox"
        description="Numbers show how many of my projects and roles used each one."
      />
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {skills.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.05} className="bg-surface p-6">
            <h3 className="text-[15px] font-medium text-text">{g.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => {
                const n = usage(s);
                return (
                  <li
                    key={s}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-raised/40 px-2.5 py-1 text-[13px] text-text-2 transition-colors duration-150 hover:border-line-strong hover:text-text"
                  >
                    {s}
                    {n > 0 && <span className="font-mono text-[11px] text-accent tabular-nums">{n}</span>}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
