import type { Metadata } from "next";
import { Cursor } from "@/components/cursor";
import { TEAM_COLORS, countPeople } from "@/lib/retreat";
import { readPublicState } from "@/lib/store";

export const metadata: Metadata = { title: "Teams" };
export const revalidate = 300;

export default async function TeamsPage() {
  const { teams } = await readPublicState();
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:pb-24">
      <h1 className="text-5xl leading-none font-semibold tracking-[-0.04em] sm:text-7xl">Teams</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        {countPeople(teams)} people in {teams.length} teams
      </p>

      <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {teams.map((team) => {
          const color = TEAM_COLORS[team.color].hex;
          return (
            <section
              key={team.id}
              id={team.id}
              aria-labelledby={`${team.id}-name`}
              className="paper scroll-mt-6 overflow-hidden rounded-2xl border-3 border-ink bg-background target:outline-4 target:outline-offset-4 target:outline-lime"
            >
              <header
                className="flex items-center gap-3 border-b-3 border-ink px-5 py-4"
                style={{ backgroundColor: color }}
              >
                <h2 id={`${team.id}-name`} className="min-w-0 flex-1 truncate text-2xl font-semibold tracking-[-0.02em]">
                  {team.name}
                </h2>
                <Cursor color={color} rotate={28} className="size-9" />
              </header>
              {team.people.length > 0 ? (
                <ul className="flex flex-col gap-3 p-5 text-lg">
                  {team.people.map((person) => (
                    <li key={person.id}>{person.name}</li>
                  ))}
                </ul>
              ) : (
                <p className="p-5 text-muted-foreground">Nobody is in this team yet.</p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
