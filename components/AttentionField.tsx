"use client";

import { useEffect, useRef } from "react";

/** Hero visual, a nod to the thesis: a heatmap grid that lights up around a
 *  "gaze" point. The gaze follows the visitor's pointer (or wanders on its
 *  own), and a live attention score measures how close it is to the board.
 *
 *  Canvas 2D, no dependencies. Readouts are written straight to the DOM at
 *  ~10 Hz so React never re-renders per frame. Pauses when off-screen. */

const COLS = 24;
const ROWS = 16;
const SIGNALS = ["face", "pose", "gaze", "posture"] as const;

export default function AttentionField() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const stateRef = useRef<HTMLSpanElement>(null);
  const coordRef = useRef<HTMLSpanElement>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // theme colours, refreshed when the <html> class changes
    let accent = "#38bdf8";
    let line = "rgba(238,240,245,0.08)";
    let text = "#eef0f5";
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue("--accent").trim() || accent;
      line = cs.getPropertyValue("--line-strong").trim() || line;
      text = cs.getPropertyValue("--text-2").trim() || text;
    };
    readColors();
    const mo = new MutationObserver(readColors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    // gaze state (normalised 0..1)
    const gaze = { x: 0.5, y: 0.45 };
    const target = { x: 0.5, y: 0.45 };
    let lastPointer = -1e9;
    let score = 0.8;
    const board = { x: 0.5, y: 0.34, w: 0.36, h: 0.2 };

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      if (x < -0.15 || x > 1.15 || y < -0.15 || y > 1.15) return;
      target.x = Math.min(1, Math.max(0, x));
      target.y = Math.min(1, Math.max(0, y));
      lastPointer = performance.now();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const hexToRgb = (c: string) => {
      const m = c.replace("#", "");
      const n = parseInt(m.length === 3 ? m.replace(/./g, "$&$&") : m, 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };

    let raf = 0;
    let visible = true;
    let lastUI = 0;

    const draw = (t: number) => {
      // idle: wander in a slow figure-eight, mostly around the board
      if (t - lastPointer > 2500) {
        const s = t / 1000;
        target.x = 0.5 + Math.sin(s * 0.55) * 0.32;
        target.y = 0.42 + Math.sin(s * 1.1) * 0.22;
      }
      const k = reduce ? 1 : 0.08;
      gaze.x += (target.x - gaze.x) * k;
      gaze.y += (target.y - gaze.y) * k;

      // attention = closeness of gaze to the board
      const dx = Math.max(0, Math.abs(gaze.x - board.x) - board.w / 2);
      const dy = Math.max(0, Math.abs(gaze.y - board.y) - board.h / 2);
      const raw = Math.max(0, 1 - Math.hypot(dx * 1.4, dy * 1.8) * 2.4);
      score += (raw - score) * 0.06;

      ctx.clearRect(0, 0, w, h);
      const [ar, ag, ab] = accent.startsWith("#") ? hexToRgb(accent) : [56, 189, 248];
      const gap = 3;
      const cw = (w - gap * (COLS + 1)) / COLS;
      const ch = (h - gap * (ROWS + 1)) / ROWS;
      const sigma = 0.16;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const cx = (c + 0.5) / COLS;
          const cy = (r + 0.5) / ROWS;
          const d2 = (cx - gaze.x) ** 2 + ((cy - gaze.y) * (h / w)) ** 2;
          let v = Math.exp(-d2 / (2 * sigma * sigma * 0.5));
          if (!reduce) v *= 0.9 + 0.1 * Math.sin(t / 380 + c * 1.7 + r * 2.3);
          const x = gap + c * (cw + gap);
          const y = gap + r * (ch + gap);
          ctx.fillStyle = v > 0.06 ? `rgba(${ar},${ag},${ab},${(0.08 + v * 0.82).toFixed(3)})` : line;
          ctx.beginPath();
          ctx.roundRect(x, y, cw, ch, 2.5);
          ctx.fill();
        }
      }

      // the board (what students should be looking at)
      const bx = (board.x - board.w / 2) * w;
      const by = (board.y - board.h / 2) * h;
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = text;
      ctx.globalAlpha = 0.7;
      ctx.strokeRect(bx, by, board.w * w, board.h * h);
      ctx.globalAlpha = 1;
      ctx.setLineDash([]);
      ctx.font = "500 11px ui-monospace, SFMono-Regular, monospace";
      ctx.fillStyle = text;
      ctx.fillText("board", bx + 6, by + 15);

      // gaze reticle
      const gx = gaze.x * w;
      const gy = gaze.y * h;
      ctx.strokeStyle = `rgb(${ar},${ag},${ab})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(gx, gy, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(gx - 20, gy);
      ctx.lineTo(gx - 6, gy);
      ctx.moveTo(gx + 6, gy);
      ctx.lineTo(gx + 20, gy);
      ctx.moveTo(gx, gy - 20);
      ctx.lineTo(gx, gy - 6);
      ctx.moveTo(gx, gy + 6);
      ctx.lineTo(gx, gy + 20);
      ctx.stroke();

      // readouts at ~10 Hz, straight to the DOM
      if (t - lastUI > 100) {
        lastUI = t;
        if (scoreRef.current) scoreRef.current.textContent = score.toFixed(2);
        if (coordRef.current) coordRef.current.textContent = `${gaze.x.toFixed(2)}, ${gaze.y.toFixed(2)}`;
        if (stateRef.current) {
          const focused = score > 0.55;
          stateRef.current.textContent = focused ? "focused" : "attention drop";
          stateRef.current.dataset.state = focused ? "ok" : "drop";
        }
        SIGNALS.forEach((_, i) => {
          const el = barRefs.current[i];
          if (!el) return;
          const jitter = reduce ? 0 : Math.sin(t / 700 + i * 1.9) * 0.08;
          const v = Math.min(1, Math.max(0.05, score * (0.85 + i * 0.05) + jitter));
          el.style.transform = `scaleX(${v.toFixed(3)})`;
        });
      }

      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      if (visible) start();
    });
    io.observe(wrap);
    const onVis = () => {
      visible = !document.hidden;
      if (visible) start();
    };
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div ref={wrapRef} className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-good opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
          </span>
          <span className="font-mono text-[12px] text-text-2">attention.live</span>
        </div>
        <span className="font-mono text-[12px] text-muted">
          gaze <span ref={coordRef} className="tabular-nums text-text-2">0.50, 0.45</span>
        </span>
      </div>

      <canvas ref={canvasRef} className="block aspect-[3/2] w-full" aria-hidden />

      <div className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3 border-t border-line px-4 py-4">
        <div>
          <div className="font-mono text-[12px] text-muted">fused score</div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span ref={scoreRef} className="font-mono text-[26px] font-medium leading-none tabular-nums text-text">
              0.80
            </span>
            <span
              ref={stateRef}
              data-state="ok"
              className="font-mono text-[12px] text-good data-[state=drop]:text-[#f87171]"
            >
              focused
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
          {SIGNALS.map((s, i) => (
            <div key={s} className="grid grid-cols-[52px_1fr] items-center gap-2">
              <span className="font-mono text-[11px] text-muted">{s}</span>
              <span className="h-1 overflow-hidden rounded-full bg-raised">
                <span
                  ref={(el) => {
                    barRefs.current[i] = el;
                  }}
                  className="block h-full origin-left rounded-full bg-accent transition-transform duration-150"
                  style={{ transform: "scaleX(0.8)" }}
                />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
