"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send } from "lucide-react";

/** Voice Bridge demo: send a message and watch it hop through the
 *  architecture (client → WebSocket gateway → API → PostgreSQL) and back.
 *  It's a visual simulation of the design, not live traffic. */

const HOPS = [
  { id: "client", label: "Client", sub: "React" },
  { id: "ws", label: "Gateway", sub: "WebSocket" },
  { id: "api", label: "API", sub: "Node.js" },
  { id: "db", label: "Database", sub: "PostgreSQL" },
];
const RANGES: [number, number][] = [
  [2, 6],
  [4, 11],
  [3, 9],
];

type Log = { id: number; text: string; ms: number };

export default function RequestFlowDemo({ accent = "#a78bfa" }: { accent?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const [logs, setLogs] = useState<Log[]>([]);
  const [rtt, setRtt] = useState<number | null>(null);
  const busy = useRef(false);
  const seq = useRef(0);

  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const rand = ([a, b]: [number, number]) => Math.round(a + Math.random() * (b - a));

  const send = async () => {
    if (busy.current) return;
    busy.current = true;
    setRtt(null);
    const id = ++seq.current;
    const add = (text: string, ms: number) => setLogs((l) => [{ id: Date.now() + Math.random(), text, ms }, ...l].slice(0, 4));
    let total = 0;

    setDir(1);
    for (let i = 0; i < HOPS.length; i++) {
      setActive(i);
      if (i > 0) {
        const ms = rand(RANGES[i - 1]);
        total += ms;
        add(`${HOPS[i - 1].label} → ${HOPS[i].label}`, ms);
      }
      await wait(380);
    }
    setDir(-1);
    for (let i = HOPS.length - 2; i >= 0; i--) {
      setActive(i);
      const ms = rand(RANGES[i]);
      total += ms;
      await wait(260);
    }
    add(`msg #${id} delivered, ack received`, total);
    setRtt(total);
    setActive(null);
    busy.current = false;
  };

  return (
    <div className="rounded-2xl border border-line bg-bg/60 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[12px] text-muted">simulation · message round trip</p>
        <button
          onClick={send}
          data-cursor="Send"
          className="inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13px] font-medium text-white transition-[filter,transform] duration-150 hover:brightness-110 active:scale-95"
          style={{ background: accent }}
        >
          <Send size={14} /> Send message
        </button>
      </div>

      <div className="relative mt-6 grid grid-cols-4 gap-2">
        {/* track */}
        <div className="absolute left-[12.5%] right-[12.5%] top-[22px] h-px bg-line-strong" aria-hidden />
        {HOPS.map((h, i) => {
          const on = active === i;
          return (
            <div key={h.id} className="relative flex flex-col items-center text-center">
              <motion.div
                animate={{ scale: on ? 1.15 : 1, backgroundColor: on ? accent : "var(--surface)" }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong font-mono text-[11px]"
                style={{ color: on ? "#fff" : "var(--text-2)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </motion.div>
              <p className="mt-2 text-[13px] font-medium text-text">{h.label}</p>
              <p className="font-mono text-[11px] text-muted">{h.sub}</p>
            </div>
          );
        })}
        {/* packet */}
        <AnimatePresence>
          {active !== null && (
            <motion.span
              key="packet"
              className="absolute top-[16px] z-20 h-3 w-3 -translate-x-1/2 rounded-full"
              style={{ background: accent, boxShadow: `0 0 16px ${accent}` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, left: `${12.5 + active * 25}%` }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
            />
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 grid gap-1 rounded-xl border border-line bg-surface p-3 font-mono text-[12px]">
        {logs.length === 0 && <p className="text-muted">Press send to trace a message {dir === 1 ? "→" : "←"}</p>}
        <AnimatePresence initial={false}>
          {logs.map((l) => (
            <motion.p
              key={l.id}
              layout
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex justify-between gap-3 text-text-2"
            >
              <span className="truncate">{l.text}</span>
              <span className="tabular-nums text-muted">{l.ms} ms</span>
            </motion.p>
          ))}
        </AnimatePresence>
      </div>
      {rtt !== null && (
        <p className="mt-3 text-[13px] text-text-2">
          Round trip <span className="font-mono text-text tabular-nums">{rtt} ms</span> · simulated latencies
        </p>
      )}
    </div>
  );
}
