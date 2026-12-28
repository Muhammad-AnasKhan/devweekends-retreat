import type { Metadata } from "next";
import Link from "next/link";
import { AutoRefresh } from "@/components/auto-refresh";
import { Cursor } from "@/components/cursor";
import { buttonVariants } from "@/components/ui/button";
import { OPEN_ACTIVITIES } from "@/lib/activities";
import { TEAM_COLORS, TOTAL_POINTS, rankTeams, type RankedTeam } from "@/lib/retreat";
import { readPublicState } from "@/lib/store";

export const metadata: Metadata = { title: "Leaderboard" };
export const revalidate = 300;

const REFRESH_SECONDS = 20;

export default async function LeaderboardPage() {
  const { teams } = await readPublicState();
  const ranked = rankTeams(teams);
  const top = ranked[0]?.points ?? 0;
  const leaders = top > 0 ? ranked.filter((team) => team.rank === 1) : [];
  const [leader] = leaders;
  // A single leader has its own card, so the list starts at second place.
  const listed = leaders.length === 1 ? ranked.slice(1) : ranked;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:pb-24">
      <AutoRefresh seconds={REFRESH_SECONDS} />
      <h1 className="text-5xl leading-none font-semibold tracking-[-0.04em] sm:text-7xl">Leaderboard</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        {TOTAL_POINTS} points to win. Scores update on their own every {REFRESH_SECONDS} seconds.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {leaders.length === 0 && <OpenCard />}
        {leaders.length === 1 && <LeaderCard team={leader} />}
        {leaders.length > 1 && <TieCard leaders={leaders} />}
        {listed.length > 0 && (
          <ol className="paper flex flex-col divide-y rounded-2xl border-3 border-ink bg-background px-4 sm:px-6">
            {listed.map((team) => (
              <TeamRow key={team.id} team={team} ranked={top > 0} full={Math.max(TOTAL_POINTS, top)} />
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

function TeamRow({ team, ranked, full }: { team: RankedTeam; ranked: boolean; full: number }) {
  const color = TEAM_COLORS[team.color].hex;
  return (
    <li className="flex flex-1 items-center gap-3 py-4 sm:gap-4">
      {ranked && (
        <span className="w-6 shrink-0 text-2xl font-medium text-muted-foreground tabular-nums sm:w-8 sm:text-3xl">
          <span className="sr-only">Rank </span>
          {team.rank}
        </span>
      )}
      <Cursor color={color} rotate={20} className="size-9 sm:size-10" />
      <div className="min-w-0 flex-1">
        <h2 className="text-xl leading-tight font-semibold tracking-[-0.02em] wrap-anywhere sm:text-2xl">{team.name}</h2>
        <div aria-hidden="true" className="relative mt-2 h-3 overflow-hidden rounded-full bg-secondary">
          <div
            className="absolute inset-0 rounded-full border-2 border-ink transition-transform duration-500 ease-out-strong"
            style={{
              backgroundColor: color,
              opacity: team.points > 0 ? 1 : 0,
              transform: `translateX(${((team.points / full - 1) * 100).toFixed(2)}%)`,
            }}
          />
        </div>
      </div>
      <p className="w-16 shrink-0 text-right text-4xl font-semibold tracking-[-0.03em] tabular-nums sm:w-24 sm:text-5xl">
        {team.points}
        <span className="sr-only"> {team.points === 1 ? "point" : "points"}</span>
      </p>
    </li>
  );
}

const CARD = "relative flex flex-col overflow-hidden rounded-2xl border-3 border-ink p-5 sm:p-8 lg:min-h-[30rem]";
const BIG_NUMBER =
  "text-[7rem] leading-[0.85] font-semibold tracking-[-0.06em] tabular-nums sm:text-[10rem] xl:text-[11rem]";

function LeaderCard({ team }: { team: RankedTeam }) {
  const color = TEAM_COLORS[team.color].hex;
  return (
    <section aria-label="First place" className={`${CARD} text-ink`} style={{ backgroundColor: color }}>
      <p className="text-lg font-medium">First place</p>
      <h2 className="mt-1 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] wrap-anywhere sm:text-5xl">
        {team.name}
      </h2>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
        <span className={BIG_NUMBER}>{team.points}</span>
        <span className="text-lg font-medium">{team.points === 1 ? "point" : "points"}</span>
      </p>
      <p className="mt-auto pt-8 pr-20 text-pretty sm:pr-24">
        {team.people.map((person) => person.name).join(", ")}
      </p>
      <Cursor
        color={color}
        rotate={-14}
        className="absolute right-4 bottom-5 size-16 sm:right-6 sm:bottom-7 sm:size-20"
      />
    </section>
  );
}

function TieCard({ leaders }: { leaders: RankedTeam[] }) {
  return (
    <section aria-label="First place" className={`${CARD} bg-secondary`}>
      <p className="text-lg font-medium">Level in first place</p>
      <h2 className="mt-1 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] wrap-anywhere sm:text-5xl">
        {leaders.length === 2 ? `${leaders[0].name} and ${leaders[1].name}` : `${leaders.length} teams`}
      </h2>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
        <span className={BIG_NUMBER}>{leaders[0].points}</span>
        <span className="text-lg font-medium">{leaders[0].points === 1 ? "point each" : "points each"}</span>
      </p>
      <div aria-hidden="true" className="mt-auto flex flex-wrap gap-3 pt-8">
        {leaders.map((team) => (
          <Cursor key={team.id} color={TEAM_COLORS[team.color].hex} rotate={14} className="size-12 sm:size-14" />
        ))}
      </div>
    </section>
  );
}

function OpenCard() {
  const [first] = OPEN_ACTIVITIES;
  return (
    <section aria-label="First place" className={`${CARD} bg-secondary`}>
      <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">First place is open</h2>
      <p className="mt-8 flex flex-wrap items-baseline gap-x-2">
        <span className={`${BIG_NUMBER} text-lime`}>{first.points}</span>
        <span className="text-lg font-medium">points</span>
      </p>
      <p className="mt-4 text-lg text-muted-foreground">for {first.name}, the first activity.</p>
      <Link href={`/activities/${first.id}`} className={`${buttonVariants({ size: "lg" })} mt-8 self-start lg:mt-auto`}>
        See the activity
      </Link>
    </section>
  );
}
