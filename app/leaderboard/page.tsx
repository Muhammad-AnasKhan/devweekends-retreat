import type { Metadata } from "next";
import { AutoRefresh } from "@/components/auto-refresh";
import { Cursor } from "@/components/cursor";
import { TEAM_COLORS, TOTAL_POINTS, rankTeams } from "@/lib/retreat";
import { readPublicState } from "@/lib/store";

export const metadata: Metadata = { title: "Leaderboard" };
export const revalidate = 300;

const REFRESH_SECONDS = 20;

export default async function LeaderboardPage() {
  const { teams } = await readPublicState();
  const ranked = rankTeams(teams);
  const top = ranked[0]?.points ?? 0;
  const laneLength = Math.max(TOTAL_POINTS, top);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:pb-24">
      <AutoRefresh seconds={REFRESH_SECONDS} />
      <h1 className="text-5xl leading-none font-semibold tracking-[-0.04em] sm:text-7xl">Leaderboard</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        {top > 0
          ? `Scores update on their own every ${REFRESH_SECONDS} seconds.`
          : "No points yet. Scores show up here as soon as the first activity is judged."}
      </p>

      <ol className="mt-10 flex flex-col gap-6 sm:mt-12 lg:gap-5">
        {ranked.map((team) => {
          const color = TEAM_COLORS[team.color].hex;
          const share = team.points / laneLength;
          return (
            <li
              key={team.id}
              className="grid grid-cols-[2rem_1fr_auto] items-center gap-x-2 gap-y-2 lg:grid-cols-[3rem_13rem_1fr_7rem] lg:gap-x-4"
            >
              <span className="col-start-1 row-start-1 text-2xl font-medium text-muted-foreground tabular-nums lg:text-3xl">
                {top > 0 && (
                  <>
                    <span className="sr-only">Rank </span>
                    {team.rank}
                  </>
                )}
              </span>
              <h2 className="col-start-2 row-start-1 truncate text-2xl font-medium lg:text-3xl">{team.name}</h2>
              <div
                aria-hidden="true"
                className="relative col-span-full row-start-2 h-12 overflow-hidden rounded-xl bg-secondary lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:h-16"
              >
                <div
                  className="absolute inset-0 transition-transform duration-500 ease-out-strong [--head:3.5rem] lg:[--head:4.5rem]"
                  style={{ transform: `translateX(calc((100% - var(--head)) * ${(share - 1).toFixed(4)}))` }}
                >
                  {team.points > 0 && (
                    <div
                      className="absolute top-1/2 right-8 -left-1 h-3.5 -translate-y-1/2 border-y-3 border-ink"
                      style={{ backgroundColor: color }}
                    />
                  )}
                  <Cursor
                    color={color}
                    rotate={109}
                    className="absolute top-2.5 right-2 size-9 lg:top-3 lg:right-2 lg:size-12"
                  />
                </div>
              </div>
              <p className="col-start-3 row-start-1 text-right text-3xl font-semibold tabular-nums lg:col-start-4 lg:text-4xl">
                {team.points}
                <span className="ml-1.5 text-base font-normal text-muted-foreground">
                  {team.points === 1 ? "point" : "points"}
                </span>
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
