"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

/** `endsAt` is set while the timer runs. `left` is what remains while it is paused. */
type Saved = { left: number; endsAt: number | null };

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

/** The timer lives in this browser, so it survives a reload or a visit to another page. */
function useSavedTimer(key: string, duration: number) {
  const text = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => null,
  );
  const saved: Saved = text ? JSON.parse(text) : { left: duration, endsAt: null };
  function store(next: Saved | null) {
    if (next) localStorage.setItem(key, JSON.stringify(next));
    else localStorage.removeItem(key);
    // The browser only tells other tabs about a change, so tell this one too.
    window.dispatchEvent(new StorageEvent("storage", { key }));
  }
  return [saved, store] as const;
}

export function ActivityTimer({ id, minutes }: { id: string; minutes: number }) {
  const duration = minutes * 60_000;
  const [{ left, endsAt }, store] = useSavedTimer(`timer:${id}`, duration);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (endsAt === null) return;
    // Read the clock each time, so a phone that slept shows the right time again.
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [endsAt]);

  const remaining = endsAt === null ? left : Math.min(duration, Math.max(0, endsAt - now));
  const seconds = Math.ceil(remaining / 1000);
  const running = endsAt !== null && seconds > 0;
  const untouched = endsAt === null && left === duration;

  function toggle() {
    const time = Date.now();
    setNow(time);
    if (endsAt === null) store({ left, endsAt: time + left });
    else store({ left: Math.max(0, endsAt - time), endsAt: null });
  }

  return (
    <section
      aria-label="Timer"
      className="paper rounded-2xl border-3 border-ink bg-lime p-5 sm:p-6"
    >
      <p role="timer" className="text-7xl leading-none font-semibold tracking-[-0.05em] tabular-nums sm:text-8xl lg:text-[6.5rem]">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
      </p>
      <p role="status" className="mt-3 text-pretty">
        {seconds === 0 ? "Time is up." : "Runs on this device only. Start it on the screen everyone can see."}
      </p>
      <div className="mt-5 flex gap-3">
        {seconds > 0 && (
          <Button size="lg" className="flex-1" onClick={toggle}>
            {running ? "Pause" : untouched ? "Start" : "Resume"}
          </Button>
        )}
        {!untouched && (
          <Button
            size="lg"
            variant="outline"
            className="flex-1 border-ink bg-transparent hover:bg-ink/10"
            onClick={() => store(null)}
          >
            Reset
          </Button>
        )}
      </div>
    </section>
  );
}
