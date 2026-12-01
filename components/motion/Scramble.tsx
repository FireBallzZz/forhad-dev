"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+<>/_";

/** Text that decodes itself: characters cycle through random glyphs and
 *  lock in left to right. Starts when scrolled into view (or on mount with
 *  `immediate`). Screen readers get the real text via aria-label. */
export default function Scramble({
  text,
  className,
  delay = 0,
  duration = 900,
  immediate = false,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = text;
      return;
    }
    let raf = 0;
    let timer = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const locked = Math.floor(p * text.length);
        let out = text.slice(0, locked);
        for (let i = locked; i < text.length; i++) {
          const ch = text[i];
          out += ch === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
        if (p < 1) raf = requestAnimationFrame(tick);
        else el.textContent = text;
      };
      timer = window.setTimeout(() => (raf = requestAnimationFrame(tick)), delay);
    };

    if (immediate) {
      run();
    } else {
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            io.disconnect();
            run();
          }
        },
        { threshold: 0.6 }
      );
      io.observe(el);
      return () => {
        io.disconnect();
        cancelAnimationFrame(raf);
        clearTimeout(timer);
      };
    }
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [text, delay, duration, immediate]);

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {text}
    </Tag>
  );
}
