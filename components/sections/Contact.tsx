"use client";

import { ArrowUpRight, Copy } from "lucide-react";
import { profile, socials } from "@/lib/content";
import Reveal from "../Reveal";
import { useUI } from "../Providers";

export default function Contact() {
  const { toast } = useUI();
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-32 sm:px-8">
      <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-px mx-auto h-px max-w-md"
          style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
        />
        <p className="font-mono text-[13px] text-muted">
          <span className="text-accent">04</span> / Contact
        </p>
        <h2 id="contact-title" className="mx-auto mt-4 max-w-2xl text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-text sm:text-[48px]">
          Let&rsquo;s build something that ships.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-[16px] leading-[26px] text-text-2">
          I&rsquo;m looking for backend, full-stack or ML engineering roles. I reply within a day.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-medium text-on-accent transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.98]"
          >
            {profile.email}
          </a>
          <button
            onClick={() => {
              void navigator.clipboard?.writeText(profile.email);
              toast("Email copied to clipboard");
            }}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line-strong px-4 text-[14px] text-text transition-colors duration-150 hover:bg-raised"
            aria-label="Copy email address"
          >
            <Copy size={15} /> Copy
          </button>
        </div>
        <div className="mt-8 flex items-center justify-center gap-6 text-[14px]">
          {socials
            .filter((s) => s.href.startsWith("http"))
            .map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-text-2 transition-colors duration-150 hover:text-text"
              >
                {s.label} <ArrowUpRight size={14} />
              </a>
            ))}
        </div>
      </Reveal>
    </section>
  );
}
