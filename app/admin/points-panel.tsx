"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import { useState } from "react";
import { Cursor } from "@/components/cursor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TEAM_COLORS, type Team } from "@/lib/retreat";
import { changePoints } from "./actions";
import { useSave } from "./use-save";

export function PointsPanel({ teams }: { teams: Team[] }) {
  return (
    <section aria-labelledby="points-heading" className="mt-10">
      <h2 id="points-heading" className="text-2xl font-medium">
        Points
      </h2>
      <p className="mt-1 text-muted-foreground">
        Type an amount, then add it or take it away. The leaderboard changes right after.
      </p>
      <ul className="paper mt-4 divide-y rounded-2xl border-3 border-ink bg-background px-4 sm:px-6">
        {teams.map((team) => (
          <PointsRow key={team.id} team={team} />
        ))}
      </ul>
    </section>
  );
}

function PointsRow({ team }: { team: Team }) {
  const [amount, setAmount] = useState("");
  const { saving, save } = useSave();
  const value = Number(amount);
  const blocked = saving || !(value > 0);

  const change = (sign: 1 | -1) =>
    save(
      () => changePoints(team.id, sign * value),
      () => setAmount(""),
    );

  return (
    <li>
      <form
        className="flex flex-col gap-3 py-4 md:flex-row md:items-center"
        onSubmit={(event) => {
          event.preventDefault();
          if (!blocked) change(1);
        }}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Cursor color={TEAM_COLORS[team.color].hex} rotate={20} className="size-8" />
          <h3 className="min-w-0 flex-1 truncate text-lg font-medium">{team.name}</h3>
          <p className="text-2xl font-semibold tabular-nums md:mr-6">
            {team.points}
            <span className="ml-1 text-base font-normal text-muted-foreground">
              {team.points === 1 ? "point" : "points"}
            </span>
          </p>
        </div>
        <div className="flex gap-3">
          <Input
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={4}
            placeholder="Amount"
            aria-label={`Amount for ${team.name}`}
            value={amount}
            onChange={(event) => setAmount(event.target.value.replace(/\D/g, ""))}
            className="flex-1 tabular-nums md:w-28 md:flex-none"
          />
          <Button
            type="button"
            variant="outline"
            disabled={blocked}
            onClick={() => change(-1)}
            aria-label={`Take points away from ${team.name}`}
            className="border-input"
          >
            <MinusIcon aria-hidden="true" />
            Take
          </Button>
          <Button type="submit" disabled={blocked} aria-label={`Add points to ${team.name}`}>
            <PlusIcon aria-hidden="true" />
            Add
          </Button>
        </div>
      </form>
    </li>
  );
}
