"use client";

import clsx from "clsx";

/** Card whose border lights up under the pointer (see `.spotlight` in CSS).
 *  Only writes two CSS variables — no React state per mouse move. */
export default function Spotlight({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={clsx("spotlight", className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
