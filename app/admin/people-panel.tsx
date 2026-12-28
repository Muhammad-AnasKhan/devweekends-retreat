"use client";

import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { Cursor } from "@/components/cursor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { MAX_NAME_LENGTH, TEAM_COLORS, type Person, type Team } from "@/lib/retreat";
import { addPerson, removePerson, updatePerson } from "./actions";
import { EditButtons, RowActions } from "./row-actions";
import { useSave } from "./use-save";

export function PeoplePanel({ teams }: { teams: Team[] }) {
  const people = teams
    .flatMap((team) => team.people.map((person) => ({ person, team })))
    .sort((a, b) => a.person.name.localeCompare(b.person.name));
  return (
    <div className="paper rounded-2xl border-3 border-ink bg-background">
      <AddPersonForm teams={teams} />
      {people.length > 0 ? (
        <ul className="border-t px-4 py-2 sm:px-6 md:columns-2 md:gap-12">
          {people.map(({ person, team }) => (
            <li key={person.id} className="flex min-h-16 break-inside-avoid items-center gap-3 py-2">
              <Cursor color={TEAM_COLORS[team.color].hex} rotate={20} className="size-6" />
              <div className="min-w-0 flex-1 leading-snug">
                <p className="font-medium wrap-anywhere">{person.name}</p>
                <p className="truncate text-muted-foreground">{team.name}</p>
              </div>
              <RowActions
                name={person.name}
                deleteNote={`They come off ${team.name} and the public list. You can add the name again later.`}
                onDelete={() => removePerson(person.id)}
                form={(close) => <EditPersonForm person={person} team={team} teams={teams} onSaved={close} />}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-t p-4 text-muted-foreground sm:px-6">Nobody is on the list yet. Add the first name above.</p>
      )}
    </div>
  );
}

function AddPersonForm({ teams }: { teams: Team[] }) {
  const [name, setName] = useState("");
  const [picked, setPicked] = useState("");
  const { saving, save } = useSave();
  const smallest = [...teams].sort((a, b) => a.people.length - b.people.length)[0];
  // Until someone picks a team, a new person goes to the smallest one.
  const teamId = teams.some((team) => team.id === picked) ? picked : smallest?.id;
  return (
    <form
      className="grid gap-3 p-4 sm:grid-cols-[1fr_12rem_auto] sm:items-end sm:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (name.trim() && teamId) save(() => addPerson(teamId, name), () => setName(""));
      }}
    >
      <div>
        <Label htmlFor="new-person">New person</Label>
        <Input
          id="new-person"
          placeholder="Full name"
          autoComplete="off"
          value={name}
          maxLength={MAX_NAME_LENGTH}
          onChange={(event) => setName(event.target.value)}
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="new-person-team">Team</Label>
        <TeamSelect id="new-person-team" teams={teams} value={teamId} onChange={setPicked} />
      </div>
      <Button type="submit" disabled={saving || !name.trim() || !teamId}>
        <PlusIcon aria-hidden="true" />
        Add
      </Button>
    </form>
  );
}

function EditPersonForm({
  person,
  team,
  teams,
  onSaved,
}: {
  person: Person;
  team: Team;
  teams: Team[];
  onSaved: () => void;
}) {
  const [name, setName] = useState(person.name);
  const [teamId, setTeamId] = useState(team.id);
  const { saving, save } = useSave();
  const changed = name.trim() !== person.name || teamId !== team.id;
  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        if (changed && name.trim()) save(() => updatePerson(person.id, name, teamId), onSaved);
      }}
    >
      <div>
        <Label htmlFor="person-name">Name</Label>
        <Input
          id="person-name"
          autoComplete="off"
          value={name}
          maxLength={MAX_NAME_LENGTH}
          onChange={(event) => setName(event.target.value)}
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="person-team">Team</Label>
        <TeamSelect id="person-team" teams={teams} value={teamId} onChange={setTeamId} />
      </div>
      <EditButtons disabled={saving || !changed || !name.trim()} />
    </form>
  );
}

function TeamSelect({
  id,
  teams,
  value,
  onChange,
}: {
  id: string;
  teams: Team[];
  value: string | undefined;
  onChange: (teamId: string) => void;
}) {
  return (
    <NativeSelect id={id} value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full">
      {teams.map((team) => (
        <NativeSelectOption key={team.id} value={team.id}>
          {team.name}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}
