"use client";

import { useEffect, useState } from "react";

// Live local time in the studio's timezone, e.g. "14:32". Renders nothing until mounted to avoid a
// server/client mismatch.
export function Clock({ timeZone, className }: { timeZone: string; className?: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timeZone]);
  return (
    <time className={className} suppressHydrationWarning>
      {now ?? "--:--"}
    </time>
  );
}
