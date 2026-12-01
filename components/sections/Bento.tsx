import Image from "next/image";
import clsx from "clsx";
import { highlights, now, profile, skills } from "@/lib/content";
import LiveClock from "../LiveClock";
import Reveal from "../Reveal";
import Spotlight from "../Spotlight";
import Scramble from "../motion/Scramble";

function Tile({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal delay={delay} className={clsx("h-full", className)}>
      <Spotlight className="h-full rounded-3xl">
        <div className="relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-line-strong">
          {children}
        </div>
      </Spotlight>
    </Reveal>
  );
}

function Marquee({ items, reverse = false, speed = "38s" }: { items: string[]; reverse?: boolean; speed?: string }) {
  const row = [...items, ...items];
  return (
    <div className="marquee-pause overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className={clsx("marquee gap-3", reverse && "marquee-reverse")} style={{ ["--marquee-speed" as string]: speed }}>
        {row.map((s, i) => (
          <span
            key={`${s}-${i}`}
            className="shrink-0 rounded-full border border-line bg-raised/50 px-4 py-2 text-[14px] text-text-2"
            aria-hidden={i >= items.length}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Bento() {
  const all = skills.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-24 sm:px-8">
      <p className="mb-6 font-mono text-[13px] text-muted">
        <span className="text-accent">00</span> / About
      </p>

      <div className="grid auto-rows-[minmax(150px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
        {/* intro */}
        <Tile className="sm:col-span-2 lg:row-span-2">
          <div className="flex h-full flex-col">
            <h2 id="about-title" className="text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-text sm:text-[38px]">
              <Scramble text="Engineer who ships" as="span" className="block" />
              <span className="text-gradient">across the stack.</span>
            </h2>
            <p className="mt-5 text-[16px] leading-[27px] text-text-2">{profile.summary}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {profile.focus.map((f) => (
                <span key={f} className="rounded-full bg-accent-soft px-3 py-1 text-[13px] font-medium text-accent">
                  {f}
                </span>
              ))}
            </div>
          </div>
        </Tile>

        {/* portrait */}
        <Tile className="lg:row-span-2" delay={0.05}>
          <div className="group absolute inset-0">
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 pt-16">
              <p className="text-[16px] font-medium text-white">{profile.name}</p>
              <p className="text-[13px] text-white/75">{profile.location}</p>
            </div>
          </div>
        </Tile>

        {/* first two stats */}
        {highlights.slice(0, 2).map((h, i) => (
          <Tile key={h.label} delay={0.1 + i * 0.05}>
            <div className="flex h-full flex-col justify-between">
              <span className="text-[44px] font-semibold leading-none tracking-[-0.04em] text-text tabular-nums">{h.value}</span>
              <div>
                <p className="text-[14px] text-text">{h.label}</p>
                <p className="mt-0.5 text-[13px] text-muted">{h.detail}</p>
              </div>
            </div>
          </Tile>
        ))}

        {/* remaining stats */}
        {highlights.slice(2).map((h, i) => (
          <Tile key={h.label} delay={0.05 + i * 0.05}>
            <div className="flex h-full flex-col justify-between">
              <span className="text-[44px] font-semibold leading-none tracking-[-0.04em] text-text tabular-nums">{h.value}</span>
              <div>
                <p className="text-[14px] text-text">{h.label}</p>
                <p className="mt-0.5 text-[13px] text-muted">{h.detail}</p>
              </div>
            </div>
          </Tile>
        ))}

        {/* clock */}
        <Tile delay={0.1}>
          <div className="flex h-full flex-col justify-between">
            <p className="font-mono text-[12px] text-muted">Dhaka · {profile.timezone}</p>
            <LiveClock className="text-[36px] font-semibold leading-none tracking-[-0.03em] text-text tabular-nums" />
            <p className="text-[13px] text-text-2">Replies within a day</p>
          </div>
        </Tile>

        {/* now */}
        <Tile delay={0.15}>
          <p className="font-mono text-[12px] text-muted">Now</p>
          <ul className="mt-3 space-y-1.5">
            {now.map((n) => (
              <li key={n} className="flex items-center gap-2 text-[14px] text-text-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {n}
              </li>
            ))}
          </ul>
        </Tile>

        {/* stack marquee */}
        <Tile className="sm:col-span-2 lg:col-span-4" delay={0.05}>
          <p className="mb-4 font-mono text-[12px] text-muted">Stack</p>
          <div className="-mx-6 space-y-3">
            <Marquee items={all.slice(0, half)} />
            <Marquee items={all.slice(half)} reverse speed="44s" />
          </div>
        </Tile>
      </div>
    </section>
  );
}
