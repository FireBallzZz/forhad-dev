import { now, profile, socials } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-[15px] font-medium text-text">{profile.name}</p>
          <p className="mt-2 max-w-xs text-[14px] leading-6 text-text-2">
            {profile.role} in {profile.location}. Built with Next.js 16, TypeScript and Tailwind CSS.
          </p>
        </div>
        <div>
          <p className="font-mono text-[12px] text-muted">Now</p>
          <ul className="mt-3 space-y-1.5 text-[14px] text-text-2">
            {now.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[12px] text-muted">Elsewhere</p>
          <ul className="mt-3 space-y-1.5 text-[14px]">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  className="text-text-2 transition-colors duration-150 hover:text-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10 text-[13px] text-muted sm:px-8">
        © {new Date().getFullYear()} {profile.name}. Press <kbd className="rounded border border-line px-1 font-mono text-[11px]">⌘K</kbd> to get around.
      </div>
    </footer>
  );
}
