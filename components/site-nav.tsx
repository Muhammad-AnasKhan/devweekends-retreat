"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/activities", label: "Activities" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/teams", label: "Teams" },
];

export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="-mr-1 flex text-sm sm:-mr-3 sm:text-base">
      {LINKS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className="flex h-11 items-center rounded-lg px-1.5 sm:px-3 font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-3 aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:decoration-lime aria-[current=page]:decoration-3 aria-[current=page]:underline-offset-8"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
