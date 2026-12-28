import type { Metadata } from "next";
import Link from "next/link";
import { ACTIVITIES } from "@/lib/activities";

export const metadata: Metadata = { title: "Activities" };
export const revalidate = 300;

export default function ActivitiesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:pb-24">
      <h1 className="text-5xl leading-none font-semibold tracking-[-0.04em] sm:text-7xl">Activities</h1>
      <p className="mt-4 text-lg text-muted-foreground sm:text-xl">Four rounds. Open one to see how it works.</p>
      <ol className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
        {ACTIVITIES.map(({ id, name, points, minutes }, index) => (
          <li key={id}>
            <Link
              href={`/activities/${id}`}
              className="group flex h-full min-h-44 flex-col rounded-2xl border-3 border-ink bg-lime p-5 text-ink transition-[background-color,transform] duration-150 ease-out-strong hover:bg-[#ebff9c] focus-visible:outline-3 focus-visible:outline-offset-4 active:scale-[0.99] sm:min-h-56 sm:p-8"
            >
              <span aria-hidden="true" className="text-2xl font-medium tabular-nums">
                {index + 1}
              </span>
              <h2 className="mt-2 text-3xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">{name}</h2>
              <p className="mt-auto pt-6 text-lg font-medium sm:text-xl">
                {points} points, {minutes} minutes
              </p>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
