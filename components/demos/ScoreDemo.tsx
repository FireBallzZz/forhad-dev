"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { BASELINE, FEATURES, predict, type Inputs } from "@/lib/scoreModel";

/** CognitivEdge demo: move the sliders and watch the predicted score and
 *  each feature's push (SHAP-style) update. Uses a small illustrative
 *  linear model, not the trained one. */
export default function ScoreDemo({ accent = "#34d399" }: { accent?: string }) {
  const [inputs, setInputs] = useState<Inputs>(() =>
    Object.fromEntries(FEATURES.map((f) => [f.key, f.default])) as Inputs
  );
  const { score, contributions } = predict(inputs);

  const mv = useMotionValue(score);
  const shown = useTransform(mv, (v) => Math.round(v).toString());
  useEffect(() => {
    const c = animate(mv, score, { duration: 0.4, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [score, mv]);

  const maxAbs = Math.max(8, ...contributions.map((c) => Math.abs(c.value)));

  return (
    <div className="rounded-2xl border border-line bg-bg/60 p-4 sm:p-5">
      <p className="font-mono text-[12px] text-muted">illustrative model · try the sliders</p>
      <div className="mt-4 grid gap-6 md:grid-cols-[1fr_1fr]">
        <div className="space-y-3">
          {FEATURES.map((f) => (
            <label key={f.key} className="block">
              <span className="flex justify-between text-[13px] text-text-2">
                {f.label}
                <span className="font-mono tabular-nums text-text">
                  {inputs[f.key]}
                  {f.unit}
                </span>
              </span>
              <input
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={inputs[f.key]}
                onChange={(e) => setInputs((s) => ({ ...s, [f.key]: Number(e.target.value) }))}
                className="mt-1.5 w-full"
                style={{ accentColor: accent }}
                data-cursor="Drag"
              />
            </label>
          ))}
        </div>

        <div>
          <p className="text-[13px] text-muted">Predicted exam score</p>
          <p className="mt-1 flex items-baseline gap-1">
            <motion.span className="text-[56px] font-semibold leading-none tracking-[-0.04em] text-text tabular-nums">{shown}</motion.span>
            <span className="text-[16px] text-muted">/100</span>
          </p>
          <p className="mt-1 text-[12px] text-muted">baseline {BASELINE}</p>

          <ul className="mt-5 space-y-2">
            {contributions.map((c) => {
              const w = (Math.abs(c.value) / maxAbs) * 50;
              const pos = c.value >= 0;
              return (
                <li key={c.key} className="grid grid-cols-[88px_1fr_44px] items-center gap-2">
                  <span className="truncate font-mono text-[11px] text-muted">{c.key}</span>
                  <span className="relative h-2">
                    <span className="absolute inset-y-0 left-1/2 w-px bg-line-strong" />
                    <motion.span
                      className="absolute inset-y-0 rounded-sm"
                      style={{ background: pos ? accent : "#f87171" }}
                      animate={{ left: pos ? "50%" : `${50 - w}%`, width: `${w}%` }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  </span>
                  <span className={"text-right font-mono text-[11px] tabular-nums " + (pos ? "text-text-2" : "text-[#f87171]")}>
                    {pos ? "+" : ""}
                    {c.value.toFixed(1)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
