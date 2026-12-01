import type { Project } from "@/lib/content";

/** Deterministic generative artwork for a project: soft colour fields in
 *  the project's accent plus a motif for its kind — orbits for research,
 *  stacked layers for full-stack, a scatter + fit line for ML. Same slug,
 *  same picture, every time. Pure SVG, no images to download. */

function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export default function CoverArt({ project, className }: { project: Project; className?: string }) {
  const r = rng(project.slug);
  const a = project.accent;
  const id = `g-${project.slug}`;
  const blobs = Array.from({ length: 4 }, () => ({ x: 40 + r() * 320, y: 30 + r() * 160, rad: 70 + r() * 90, o: 0.25 + r() * 0.35 }));

  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="34" />
        </filter>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity="0.07" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill="var(--raised)" />
      <g filter={`url(#${id}-blur)`}>
        {blobs.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.rad} fill={i === 1 ? "#a78bfa" : a} opacity={b.o} />
        ))}
      </g>
      <rect width="400" height="240" fill={`url(#${id}-grid)`} className="text-text" />

      {project.kind === "research" && (
        <g fill="none" stroke={a} strokeWidth="1.4">
          {[28, 52, 78, 106].map((rad, i) => (
            <ellipse key={rad} cx="200" cy="120" rx={rad * 1.6} ry={rad} opacity={0.9 - i * 0.18} transform={`rotate(${-14 + i * 6} 200 120)`} />
          ))}
          {Array.from({ length: 4 }, (_, i) => {
            const t = r() * Math.PI * 2;
            const rad = [28, 52, 78, 106][i];
            return <circle key={i} cx={200 + Math.cos(t) * rad * 1.6} cy={120 + Math.sin(t) * rad} r="4.5" fill={a} stroke="none" />;
          })}
          <circle cx="200" cy="120" r="8" fill={a} stroke="none" />
        </g>
      )}

      {project.kind === "fullstack" && (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${120 + i * 14} ${66 + i * 30})`}>
              <path d="M80 0 L160 36 L80 72 L0 36 Z" fill="var(--surface)" fillOpacity={0.55 + i * 0.15} stroke={a} strokeWidth="1.4" />
              <path d="M40 36 L80 54 L120 36" fill="none" stroke={a} strokeOpacity="0.5" />
            </g>
          ))}
        </g>
      )}

      {project.kind === "ml" && (
        <g>
          {Array.from({ length: 34 }, (_, i) => {
            const x = 60 + r() * 280;
            const y = 200 - (x - 60) * 0.5 + (r() - 0.5) * 70;
            return <circle key={i} cx={x} cy={y} r={2.5 + r() * 2} fill={a} opacity={0.5 + r() * 0.5} />;
          })}
          <line x1="50" y1="205" x2="350" y2="55" stroke="var(--text)" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.7" />
        </g>
      )}
    </svg>
  );
}
