import Link from "next/link";
import type { CSSProperties } from "react";
import { Cursor } from "@/components/cursor";
import { buttonVariants } from "@/components/ui/button";
import { EVENT, TEAM_COLORS } from "@/lib/retreat";
import { readPublicState } from "@/lib/store";
import { cn } from "@/lib/utils";

export const revalidate = 300;

/**
 * Where each team's cursor sits around the headline on wide screens, in percent
 * of the hero. All of them point at the headline, as on the banner.
 */
const SPOTS = [
  { x: 5, y: 8, rotate: 142, small: 44 },
  { x: 81, y: 6, rotate: -112, small: 16 },
  { x: 2, y: 42, rotate: 104, small: -10 },
  { x: 86, y: 40, rotate: -72, small: 52 },
  { x: 10, y: 71, rotate: 66, small: 20 },
  { x: 77, y: 70, rotate: -28, small: -18 },
  { x: 31, y: 80, rotate: 34, small: 40 },
  { x: 56, y: 80, rotate: 0, small: 8 },
];

/** Vertical shifts for the phone layout. Each column of three keeps the same lean, so rows never touch. */
const SHIFTS = [8, 28, 0, 12, 32, 4, 8, 28];

export default async function HomePage() {
  const { teams } = await readPublicState();
  return (
    <section className="relative mx-auto flex w-full max-w-[90rem] flex-1 flex-col items-center overflow-x-clip px-4 pt-8 pb-16 text-center sm:pt-12 lg:min-h-[max(38rem,calc(100svh-5rem))] lg:justify-center lg:pt-0 lg:pb-20">
      <p className="text-lg font-medium sm:text-2xl">{EVENT.name}</p>
      <h1 className="mt-4 text-[clamp(3.75rem,min(19vw,24svh),10.5rem)] leading-[0.98] font-semibold tracking-[-0.05em]">
        Finally,
        <span className="block text-lime">in person.</span>
      </h1>
      <p className="mt-6 text-lg text-muted-foreground sm:text-xl">{EVENT.dates}</p>
      <div className="relative z-10 mt-8 flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
        <Link href="/leaderboard" className={buttonVariants({ size: "lg" })}>
          See the leaderboard
        </Link>
        <Link
          href="/teams"
          className={cn(
            buttonVariants({ size: "lg", variant: "outline" }),
            "border-input bg-transparent hover:bg-secondary",
          )}
        >
          Find your team
        </Link>
      </div>

      <ul
        aria-label="Teams"
        className="mt-12 grid w-full max-w-md grid-cols-3 gap-y-2 lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:block lg:max-w-none"
      >
        {teams.map((team, index) => {
          const spot = SPOTS[index % SPOTS.length];
          const color = TEAM_COLORS[team.color].hex;
          return (
            <li
              key={team.id}
              className="top-(--shift) relative animate-arrive lg:absolute lg:top-(--y) lg:left-(--x)"
              style={
                {
                  "--x": `${spot.x}%`,
                  "--y": `${spot.y}%`,
                  "--shift": `${SHIFTS[index % SHIFTS.length]}px`,
                  "--from-x": `${spot.x < 50 ? -48 : 48}px`,
                  "--from-y": `${spot.y < 40 ? -24 : 24}px`,
                  "--turn": `${spot.rotate}deg`,
                  "--turn-small": `${spot.small}deg`,
                  animationDelay: `${index * 60}ms`,
                } as CSSProperties
              }
            >
              <Link
                href={`/teams#${team.id}`}
                className="group pointer-events-auto inline-flex flex-col items-center gap-2 rounded-xl p-1 focus-visible:outline-3"
              >
                <Cursor
                  color={color}
                  className="size-16 rotate-(--turn-small) sm:size-20 lg:size-28 lg:rotate-(--turn) xl:size-32"
                />
                <span
                  className="max-w-[28vw] truncate rounded-lg border-2 border-ink px-2.5 py-1 text-sm font-medium text-ink sm:text-base lg:max-w-32 xl:max-w-40"
                  style={{ backgroundColor: color }}
                >
                  {team.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
