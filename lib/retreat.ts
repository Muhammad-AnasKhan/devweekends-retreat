/** Types, colours and rules shared by the server and the browser. */

export const EVENT = {
  name: "Core Team Retreat 2027",
  dates: "29 and 30 December",
};

/** Colours sampled from the retreat banner, plus two spare ones (sky, violet). */
export const TEAM_COLORS = {
  orange: { label: "Orange", hex: "#fe704c" },
  teal: { label: "Teal", hex: "#5adccc" },
  yellow: { label: "Yellow", hex: "#ffcd35" },
  pink: { label: "Pink", hex: "#ffb4e9" },
  lime: { label: "Lime", hex: "#defe64" },
  cream: { label: "Cream", hex: "#fffaee" },
  sky: { label: "Sky", hex: "#8ecbff" },
  violet: { label: "Violet", hex: "#b9a2ff" },
} as const;

export type ColorId = keyof typeof TEAM_COLORS;
export const COLOR_IDS = Object.keys(TEAM_COLORS) as ColorId[];

/** Every team needs its own colour, so there can be as many teams as colours. */
export const MAX_TEAMS = COLOR_IDS.length;
export const MAX_NAME_LENGTH = 40;
/**
 * The length of a full lane on the leaderboard: four activities worth 40, 30, 20 and 30.
 * It stretches if a team goes past it.
 */
export const TOTAL_POINTS = 120;

export type Person = { id: string; name: string };
export type Team = {
  id: string;
  name: string;
  color: ColorId;
  points: number;
  people: Person[];
};
export type RetreatState = { teams: Team[] };

export type RankedTeam = Team & { rank: number };

/** Highest points first. Teams on equal points share a rank. */
export function rankTeams(teams: Team[]): RankedTeam[] {
  const sorted = [...teams].sort((a, b) => b.points - a.points);
  return sorted.map((team) => ({
    ...team,
    rank: sorted.findIndex((other) => other.points === team.points) + 1,
  }));
}

export function countPeople(teams: Team[]) {
  return teams.reduce((sum, team) => sum + team.people.length, 0);
}
