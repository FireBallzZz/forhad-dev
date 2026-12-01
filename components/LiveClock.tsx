"use client";

import { useEffect, useState } from "react";

/** Current time in Dhaka, ticking. Renders nothing until mounted so the
 *  server and client HTML match. */
export default function LiveClock({ timeZone = "Asia/Dhaka", className }: { timeZone?: string; className?: string }) {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone });
    const tick = () => setNow(fmt.format(new Date()));
    const id = window.setInterval(tick, 1000);
    const first = window.setTimeout(tick, 0);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(first);
    };
  }, [timeZone]);
  return (
    <span className={className} suppressHydrationWarning>
      {now || "--:--:--"}
    </span>
  );
}
