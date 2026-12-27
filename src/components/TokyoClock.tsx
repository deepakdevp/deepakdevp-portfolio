"use client";

import { useEffect, useState } from "react";

// The current time in a given zone, to the minute. The server cannot know it, so the
// first render is a placeholder of the same width and the browser fills it in.
export function TokyoClock({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(format.format(new Date()));

    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{time ?? "--:--"}</span>;
}
