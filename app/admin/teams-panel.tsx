"use client";

import { CheckIcon, PlusIcon, XIcon } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import {
  COLOR_IDS,
  MAX_NAME_LENGTH,
  MAX_TEAMS,
  TEAM_COLORS,
  countPeople,
  type Person,
  type Team,
} from "@/lib/retreat";
import {
  addPerson,
  addTeam,
  movePerson,
  recolorTeam,
  removePerson,
  removeTeam,
  renameTeam,
} from "./actions";
import { useSave } from "./use-save";

export function TeamsPanel({ teams }: { teams: Team[] }) {
  const { saving, save } = useSave();
  return (
    <section aria-labelledby="teams-heading" className="mt-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="teams-heading" className="text-2xl font-medium">
            Teams
          </h2>
          <p className="mt-1 text-muted-foreground">
            {countPeople(teams)} people in {teams.length} teams
          </p>
        </div>
        {teams.length < MAX_TEAMS && (
          <Button disabled={saving} onClick={() => save(addTeam)}>
            <PlusIcon aria-hidden="true" />
            Add team
          </Button>
        )}
      </div>
      <div className="mt-4 grid items-start gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
        {teams.map((team) => (
          <TeamCard key={team.id} team={team} teams={teams} />
        ))}
      </div>
    </section>
  );
}

function TeamCard({ team, teams }: { team: Team; teams: Team[] }) {
  const [name, setName] = useState(team.name);
  const [newPerson, setNewPerson] = useState("");
  const { saving, save } = useSave();
  const nameChanged = name.trim() !== "" && name.trim() !== team.name;

  return (
    <section
      aria-label={team.name}
      className="paper overflow-hidden rounded-2xl border-3 border-ink bg-background"
    >
      <form
        className="flex gap-2 border-b-3 border-ink p-4"
        style={{ backgroundColor: TEAM_COLORS[team.color].hex }}
        onSubmit={(event) => {
          event.preventDefault();
          if (nameChanged) save(() => renameTeam(team.id, name));
        }}
      >
        <Input
          aria-label={`Name of ${team.name}`}
          value={name}
          maxLength={MAX_NAME_LENGTH}
          onChange={(event) => setName(event.target.value)}
          className="border-ink/50 bg-background text-lg font-medium"
        />
        {nameChanged && (
          <Button type="submit" disabled={saving}>
            Save
          </Button>
        )}
      </form>

      <div role="group" aria-label={`Colour of ${team.name}`} className="grid grid-cols-8 px-3 pt-3">
        {COLOR_IDS.map((id) => {
          const selected = id === team.color;
          const owner = teams.find((other) => other.color === id && other.id !== team.id);
          const { label, hex } = TEAM_COLORS[id];
          return (
            <button
              key={id}
              type="button"
              aria-pressed={selected}
              aria-label={owner ? `${label}, swap with ${owner.name}` : label}
              title={owner ? `${label}, swap with ${owner.name}` : label}
              disabled={saving}
              onClick={() => !selected && save(() => recolorTeam(team.id, id))}
              className="flex h-11 items-center justify-center rounded-lg transition-transform duration-150 ease-out-strong focus-visible:outline-3 active:scale-95 disabled:opacity-50"
            >
              <span
                className="flex size-7 items-center justify-center rounded-md border-2 border-ink"
                style={{ backgroundColor: hex }}
              >
                {selected && <CheckIcon aria-hidden="true" className="size-4" strokeWidth={3} />}
              </span>
            </button>
          );
        })}
      </div>

      {team.people.length > 0 ? (
        <ul className="flex flex-col gap-1 py-3 pr-2 pl-4">
          {team.people.map((person) => (
            <PersonRow key={person.id} person={person} team={team} teams={teams} />
          ))}
        </ul>
      ) : (
        <div className="p-4">
          <p className="text-muted-foreground">Nobody is in this team yet. Add a name below or move someone in.</p>
          <Button
            variant="destructive"
            disabled={saving}
            onClick={() => save(() => removeTeam(team.id))}
            className="mt-3"
          >
            Remove team
          </Button>
        </div>
      )}

      <form
        className="flex gap-2 border-t p-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (newPerson.trim()) save(() => addPerson(team.id, newPerson), () => setNewPerson(""));
        }}
      >
        <Input
          aria-label={`New person for ${team.name}`}
          placeholder="Full name"
          autoComplete="off"
          value={newPerson}
          maxLength={MAX_NAME_LENGTH}
          onChange={(event) => setNewPerson(event.target.value)}
        />
        <Button type="submit" variant="outline" disabled={saving || !newPerson.trim()} className="border-input">
          Add
        </Button>
      </form>
    </section>
  );
}

function PersonRow({ person, team, teams }: { person: Person; team: Team; teams: Team[] }) {
  const [confirming, setConfirming] = useState(false);
  const { saving, save } = useSave();
  return (
    <li className="flex items-center gap-1">
      <span className="min-w-0 flex-1 leading-snug">{person.name}</span>
      <NativeSelect
        aria-label={`Team for ${person.name}`}
        value={team.id}
        disabled={saving}
        onChange={(event) => {
          const teamId = event.target.value;
          save(() => movePerson(person.id, teamId));
        }}
        className="w-28 shrink-0"
      >
        {teams.map((option) => (
          <NativeSelectOption key={option.id} value={option.id}>
            {option.name}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <Button
        variant="ghost"
        size="icon"
        disabled={saving}
        aria-label={`Remove ${person.name}`}
        onClick={() => setConfirming(true)}
      >
        <XIcon aria-hidden="true" />
      </Button>
      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent className="paper">
          <AlertDialogHeader>
            <AlertDialogTitle>Remove {person.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              They come off {team.name} and the public list. You can add the name again later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                setConfirming(false);
                save(() => removePerson(person.id));
              }}
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  );
}
