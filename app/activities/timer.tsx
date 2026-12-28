"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function ActivityTimer({ minutes }: { minutes: number }) {
  const duration = minutes * 60_000;
  const [remaining, setRemaining] = useState(duration);
  const [deadline, setDeadline] = useState<number | null>(null);

  useEffect(() => {
    if (deadline === null) return;
    // Recalculate against the clock after a phone sleeps or the tab is hidden.
    const timer = window.setInterval(() => {
      const left = Math.max(0, deadline - Date.now());
      setRemaining(left);
      if (!left) setDeadline(null);
    }, 250);
    return () => window.clearInterval(timer);
  }, [deadline]);

  const seconds = Math.ceil(remaining / 1000);
  function toggle() {
    if (deadline === null) {
      setDeadline(Date.now() + remaining);
    } else {
      setRemaining(Math.max(0, deadline - Date.now()));
      setDeadline(null);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 border-t p-5">
      <span role="timer" className="mr-auto text-3xl font-semibold tabular-nums">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
      </span>
      <span role="status">{!seconds && "Time’s up"}</span>
      <Button onClick={toggle} disabled={!seconds}>
        {deadline !== null ? "Pause" : remaining === duration ? "Start" : "Resume"}
      </Button>
      <Button variant="outline" onClick={() => {
        setDeadline(null);
        setRemaining(duration);
      }}>Reset</Button>
    </div>
  );
}
