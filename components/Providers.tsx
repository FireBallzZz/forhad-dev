"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ThemeProvider } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import { Check } from "lucide-react";
import CommandPalette from "./CommandPalette";

/* ---------------- toast ---------------- */

type UI = {
  toast: (message: string) => void;
  openPalette: () => void;
  scrollTo: (target: string) => void;
};
const UIContext = createContext<UI | null>(null);

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <Providers>");
  return ctx;
}

/* ---------------- providers ---------------- */

export default function Providers({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const timer = useRef<number | undefined>(undefined);

  // Smooth scrolling (skipped for reduced-motion users).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -72 } });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // ⌘K / Ctrl+K opens the palette from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toast = useCallback((m: string) => {
    setMessage(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(null), 2200);
  }, []);

  const scrollTo = useCallback((target: string) => {
    const el = document.querySelector(target);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el as HTMLElement, { offset: -72 });
    else el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const openPalette = useCallback(() => setPaletteOpen(true), []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <UIContext.Provider value={{ toast, openPalette, scrollTo }}>
        {children}
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        <AnimatePresence>
          {message && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-[14px] text-text shadow-lg shadow-black/20"
            >
              <Check size={16} className="text-good" />
              {message}
            </motion.div>
          )}
        </AnimatePresence>
      </UIContext.Provider>
    </ThemeProvider>
  );
}
