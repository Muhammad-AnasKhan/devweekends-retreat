import Image from "next/image";
import Link from "next/link";
import { EVENT, TEAM_COLORS } from "@/lib/retreat";
import { readPublicState } from "@/lib/store";
import logo from "@/public/dev-weekends.png";
import { Cursor } from "./cursor";

const LINKS = [
  { href: "/activities", label: "Activities" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/teams", label: "Teams" },
  { href: "/admin", label: "Admin" },
];

/** How each cursor leans as it looks in from the bottom edge, as on the banner. */
const PEEK = [
  { rotate: 34, drop: 20 },
  { rotate: 8, drop: 36 },
  { rotate: 26, drop: 12 },
  { rotate: -6, drop: 32 },
  { rotate: 14, drop: 16 },
  { rotate: -20, drop: 28 },
  { rotate: 20, drop: 36 },
  { rotate: 0, drop: 20 },
];

export async function SiteFooter() {
  const { teams } = await readPublicState();
  return (
    <footer className="mt-auto overflow-hidden border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pt-12 pb-8 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div className="flex items-center gap-4">
          <Image src={logo} alt="Dev Weekends" className="h-16 w-auto" />
          <div>
            <p className="font-medium">{EVENT.name}</p>
            <p className="text-muted-foreground">{EVENT.dates}</p>
          </div>
        </div>
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="flex h-11 items-center rounded-lg px-3 text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-3"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div aria-hidden="true" className="mx-auto flex h-16 w-full max-w-6xl justify-between px-4 sm:h-24 sm:px-6">
        {teams.map((team, index) => {
          const { rotate, drop } = PEEK[index % PEEK.length];
          return (
            <Cursor
              key={team.id}
              color={TEAM_COLORS[team.color].hex}
              rotate={rotate}
              className="size-14 sm:size-28"
              style={{ marginTop: `${drop / 16}rem` }}
            />
          );
        })}
      </div>
    </footer>
  );
}
