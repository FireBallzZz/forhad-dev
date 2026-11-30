"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import clsx from "clsx";
import { Moon, Search, Sun } from "lucide-react";
import { profile } from "@/lib/content";
import { useUI } from "./Providers";

const NAV = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-lg text-text-2 transition-colors duration-150 hover:bg-raised hover:text-text"
      aria-label="Toggle colour theme"
    >
      {/* Both icons render; CSS picks one, so there's no hydration flicker. */}
      <Sun size={17} className="hidden dark:block" />
      <Moon size={17} className="dark:hidden" />
    </button>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { openPalette, scrollTo } = useUI();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled ? "border-line bg-bg/80 backdrop-blur-md" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label={`${profile.name}, home`}>
          <span className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-line-strong">
            <Image src={profile.avatar} alt="" fill sizes="32px" className="object-cover" />
          </span>
          <span className="text-[15px] font-medium text-text">{profile.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`/#${n.id}`}
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  scrollTo(`#${n.id}`);
                }
              }}
              className="rounded-lg px-3 py-2 text-[14px] text-text-2 transition-colors duration-150 hover:text-text"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            onClick={openPalette}
            className="flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-[13px] text-muted transition-colors duration-150 hover:border-line-strong hover:text-text"
            aria-label="Open command palette"
          >
            <Search size={15} />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-line px-1 font-mono text-[11px] sm:inline">⌘K</kbd>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
