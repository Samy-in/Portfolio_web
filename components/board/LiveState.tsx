"use client";

import { useEffect, useState } from "react";
import { useSlowTick } from "@/lib/clock";

/**
 * Honest live state. Every number here is real: the visitor's own clock, their
 * viewport, their scroll position. No invented visitor counters.
 */

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

/** Wall clock, sampled on the page's clock at roughly one second. */
export function BoardClock({ className }: { className?: string }) {
  const beat = useSlowTick(8);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const now = new Date();
  const label = mounted
    ? `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    : "--:--:--";

  return (
    <time className={className} data-beat={beat} suppressHydrationWarning>
      {label}
    </time>
  );
}

/** Viewport width as the platform, scroll depth as the track. */
export function PlatformTrack({ className }: { className?: string }) {
  const [platform, setPlatform] = useState<number | null>(null);
  const [track, setTrack] = useState(0);

  useEffect(() => {
    const read = () => {
      setPlatform(window.innerWidth);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setTrack(max > 0 ? Math.round((window.scrollY / max) * 99) : 0);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  return (
    <span className={className} data-numeric suppressHydrationWarning>
      Platform {platform ?? "----"} · Track {pad(track)}
    </span>
  );
}
