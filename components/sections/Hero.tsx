"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Copy } from "lucide-react";
import { profile } from "@/lib/content";
import Magnetic from "../motion/Magnetic";
import Scramble from "../motion/Scramble";
import LiveClock from "../LiveClock";
import { useUI } from "../Providers";

// three.js only loads in the browser, after first paint.
const NeuralField = dynamic(() => import("../NeuralField"), { ssr: false });

const EASE = [0.22, 1, 0.36, 1] as const;

/** Each letter rises out of a mask with a slight stagger. */
/** Colour for letter i of n along text → accent → violet (gradient text
 *  can't reach letters that animate on their own layers, so each letter
 *  gets its own colour instead). */
function gradientAt(i: number, n: number) {
  const t = n <= 1 ? 0 : i / (n - 1);
  return t < 0.5
    ? `color-mix(in oklab, var(--accent) ${Math.round(t * 200)}%, var(--text))`
    : `color-mix(in oklab, #a78bfa ${Math.round((t - 0.5) * 200)}%, var(--accent))`;
}

function Letters({ text, delay = 0, className, gradient = false }: { text: string; delay?: number; className?: string; gradient?: boolean }) {
  const chars = Array.from(text);
  // group letters by word so lines only break between words
  const words: { ch: string; i: number }[][] = [[]];
  chars.forEach((ch, i) => (ch === " " ? words.push([]) : words[words.length - 1].push({ ch, i })));
  return (
    <span className={className} aria-hidden>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.map(({ ch, i }) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            style={gradient ? { color: gradientAt(i, chars.length) } : undefined}
            initial={{ y: "110%", rotate: 8 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 1, ease: EASE, delay: delay + i * 0.035 }}
          >
            {ch}
          </motion.span>
        </span>
          ))}
          {wi < words.length - 1 && <span className="inline-block w-[0.28em]" />}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { toast, scrollTo } = useUI();
  const [first, ...rest] = profile.name.split(" ");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast("Email copied to clipboard");
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* background: gradient mesh + 3D network */}
      <div aria-hidden className="mesh absolute inset-0 -z-20" />
      <NeuralField className="absolute inset-0 -z-10 opacity-90" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-bg to-transparent" />
      {/* keep the headline crisp over the network */}
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-bg/85 via-bg/40 to-transparent lg:w-3/4" />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-10 pt-28 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
          className="glass inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[13px] text-text-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-good opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
          </span>
          {profile.availability}
        </motion.div>

        <h1
          className="mt-6 font-semibold leading-[0.9] tracking-[-0.055em] text-text"
          style={{ fontSize: "clamp(56px, 11.5vw, 168px)" }}
          aria-label={profile.name}
        >
          <Letters text={first} delay={0.55} className="block" />
          <Letters text={rest.join(" ")} delay={0.8} className="block" gradient />
        </h1>

        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[14px] text-accent">
              <Scramble text={`${profile.role} · ${profile.focus.join(" · ")}`} immediate delay={1300} duration={1200} />
            </p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.4 }}
              className="mt-4 text-[18px] leading-[29px] text-text-2"
            >
              {profile.headline} {profile.summary}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.55 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <button
                onClick={() => scrollTo("#work")}
                data-cursor="Work"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-on-accent shadow-[0_10px_40px_-10px_var(--accent)] transition-[filter] duration-150 hover:brightness-110"
              >
                See my work <ArrowDown size={17} />
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={copyEmail}
                data-cursor="Copy"
                className="glass inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-[15px] font-medium text-text transition-colors duration-150 hover:border-accent"
              >
                <Copy size={16} /> Copy email
              </button>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      {/* bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="mx-auto flex w-full max-w-6xl items-end justify-between px-5 pb-8 font-mono text-[12px] text-muted sm:px-8"
      >
        <div className="space-y-1">
          <p>{profile.location}</p>
          <p>
            Local time <LiveClock className="tabular-nums text-text-2" />
          </p>
        </div>
        <button onClick={() => scrollTo("#about")} className="group flex flex-col items-center gap-2" aria-label="Scroll down">
          <span>Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-line-strong">
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-accent"
              animate={{ y: [-16, 40] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </button>
        <p className="hidden text-right sm:block">
          {profile.university}
          <br />
          CSE · Thesis on CV + LLMs
        </p>
      </motion.div>
    </section>
  );
}
