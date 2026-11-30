"use client";

import { motion } from "framer-motion";
import { ArrowDown, Copy, Mail } from "lucide-react";
import { profile, socials } from "@/lib/content";
import AttentionField from "../AttentionField";
import { GithubIcon, LinkedinIcon } from "../BrandIcons";
import { useUI } from "../Providers";

const EASE = [0.22, 1, 0.36, 1] as const;
const icons: Record<string, React.ElementType> = { GitHub: GithubIcon, LinkedIn: LinkedinIcon, Email: Mail };

/** Headline words rise out of a mask one after another. */
function MaskedWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: delay + i * 0.06 }}
          >
            {word}
            {" "}
          </motion.span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const { toast, scrollTo } = useUI();
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast("Email copied to clipboard");
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      {/* faint grid, fading out */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[13px] text-text-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-good" />
            {profile.availability}
          </motion.div>

          <h1 className="mt-6 text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-text sm:text-[56px] lg:text-[64px]">
            <MaskedWords text={profile.headline} delay={0.1} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
            className="mt-6 max-w-xl text-[17px] leading-[28px] text-text-2"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => scrollTo("#work")}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-medium text-on-accent transition-[transform,filter] duration-150 hover:brightness-110 active:scale-[0.98]"
            >
              See my work <ArrowDown size={16} />
            </button>
            <button
              onClick={copyEmail}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 text-[14px] font-medium text-text transition-[background-color,transform] duration-150 hover:bg-raised active:scale-[0.98]"
            >
              <Copy size={15} /> Copy email
            </button>
            <div className="ml-1 flex items-center">
              {socials
                .filter((s) => s.href.startsWith("http"))
                .map((s) => {
                  const Icon = icons[s.label];
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-text-2 transition-colors duration-150 hover:bg-raised hover:text-text"
                    >
                      <Icon width={19} height={19} />
                    </a>
                  );
                })}
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-10 font-mono text-[12px] text-muted"
          >
            {profile.location} · {profile.timezone} · {profile.focus.join(" · ")}
          </motion.p>
        </div>

        <motion.figure
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
        >
          <AttentionField />
          <figcaption className="mt-3 text-[13px] text-muted">
            Move your cursor over it. My thesis scores classroom attention like this, from four vision models at once.
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
