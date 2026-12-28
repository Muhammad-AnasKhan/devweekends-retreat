"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="text-5xl leading-none font-semibold tracking-[-0.04em] sm:text-7xl">This page did not load</h1>
      <p className="mt-4 text-lg text-muted-foreground">Check your connection, then try again.</p>
      <Button size="lg" className="mt-8" onClick={() => retry()}>
        Try again
      </Button>
    </div>
  );
}
