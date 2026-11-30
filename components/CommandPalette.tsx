"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, AtSign, Briefcase, Copy, FileText, Hash, Moon, Search } from "lucide-react";
import { profile, projects, socials } from "@/lib/content";
import { rank } from "@/lib/search";
import { useUI } from "./Providers";

type Item = {
  id: string;
  group: "Go to" | "Case studies" | "Actions" | "Elsewhere";
  label: string;
  hint?: string;
  icon: React.ElementType;
  run: () => void;
};

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  // The dialog mounts fresh on every open, so its query and selection start clean.
  return <AnimatePresence>{open && <Dialog onClose={onClose} />}</AnimatePresence>;
}

function Dialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { toast, scrollTo } = useUI();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const items = useMemo<Item[]>(() => {
    const section = (id: string, label: string): Item => ({
      id: `go-${id}`,
      group: "Go to",
      label,
      icon: Hash,
      run: () => (pathname === "/" ? scrollTo(`#${id}`) : router.push(`/#${id}`)),
    });
    return [
      section("work", "Selected work"),
      section("experience", "Experience"),
      section("skills", "Skills"),
      section("contact", "Contact"),
      ...projects.map<Item>((p) => ({
        id: `cs-${p.slug}`,
        group: "Case studies",
        label: p.title,
        hint: p.tagline,
        icon: FileText,
        run: () => router.push(`/work/${p.slug}`),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: Copy,
        run: () => {
          void navigator.clipboard?.writeText(profile.email);
          toast("Email copied");
        },
      },
      {
        id: "theme",
        group: "Actions",
        label: resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        icon: Moon,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      ...socials
        .filter((s) => s.href.startsWith("http"))
        .map<Item>((s) => ({
          id: `out-${s.label}`,
          group: "Elsewhere",
          label: s.label,
          hint: s.handle,
          icon: s.label === "GitHub" ? Briefcase : AtSign,
          run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
        })),
    ];
  }, [pathname, resolvedTheme, router, scrollTo, setTheme, toast]);

  const results = useMemo(() => rank(items, query, (i) => `${i.label} ${i.hint ?? ""} ${i.group}`), [items, query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const choose = (item: Item | undefined) => {
    if (!item) return;
    onClose();
    // let the dialog close before navigating/scrolling
    window.setTimeout(item.run, 60);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl shadow-black/40"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={18} className="text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                autoFocus
                placeholder="Search pages, projects, actions"
                className="h-14 flex-1 bg-transparent text-[15px] text-text outline-none placeholder:text-muted focus-visible:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[active] ? `opt-${results[active].id}` : undefined}
              />
              <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">esc</kbd>
            </div>
            <ul id="palette-list" ref={listRef} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-8 text-center text-[14px] text-muted">No results</li>}
              {results.map((item, i) => {
                const header = i === 0 || results[i - 1].group !== item.group ? item.group : null;
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    {header && <div className="px-3 pb-1 pt-3 text-[12px] text-muted">{header}</div>}
                    <button
                      id={`opt-${item.id}`}
                      data-index={i}
                      role="option"
                      aria-selected={i === active}
                      onMouseMove={() => setActive(i)}
                      onClick={() => choose(item)}
                      className={
                        "flex h-11 w-full items-center gap-3 rounded-lg px-3 text-left transition-colors duration-100 " +
                        (i === active ? "bg-raised text-text" : "text-text-2")
                      }
                    >
                      <Icon size={16} className={i === active ? "text-accent" : "text-muted"} />
                      <span className="truncate text-[14px]">{item.label}</span>
                      {item.hint && <span className="ml-auto hidden truncate pl-4 text-[12px] text-muted sm:block">{item.hint}</span>}
                      {i === active && <ArrowRight size={14} className="shrink-0 text-muted" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
  );
}
