import clsx from "clsx";
import type { CaseStudy } from "@/lib/content";

/** Data-flow diagram: nodes left-to-right (top-to-bottom on phones) with
 *  animated dashed connectors showing data moving through the system. */
export default function Architecture({
  nodes,
  accent,
  compact = false,
}: {
  nodes: CaseStudy["architecture"];
  accent: string;
  compact?: boolean;
}) {
  return (
    <ol
      className={clsx("flex flex-col items-stretch", compact ? "gap-0" : "md:flex-row md:items-center")}
      aria-label="System architecture, in order of data flow"
    >
      {nodes.map((n, i) => (
        <li key={n.label} className={clsx("flex flex-col items-stretch", !compact && "md:flex-1 md:flex-row md:items-center")}>
          <div
            className="rounded-xl border border-line bg-raised/60 px-3.5 py-2.5"
            style={{ boxShadow: i === 0 ? `inset 3px 0 0 ${accent}` : undefined }}
          >
            <div className="text-[13px] font-medium leading-tight text-text">{n.label}</div>
            <div className="mt-0.5 font-mono text-[11px] leading-tight text-muted">{n.note}</div>
          </div>
          {i < nodes.length - 1 && (
            <svg
              className={clsx("mx-auto shrink-0", compact ? "h-4 w-2" : "h-5 w-2 md:mx-0 md:h-2 md:w-full md:min-w-4")}
              preserveAspectRatio="none"
              aria-hidden
            >
              <line x1="1" y1="0" x2="1" y2="100%" stroke={accent} strokeWidth="2" className={clsx("flow", !compact && "md:hidden")} />
              {!compact && <line x1="0" y1="1" x2="100%" y2="1" stroke={accent} strokeWidth="2" className="flow hidden md:block" />}
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
