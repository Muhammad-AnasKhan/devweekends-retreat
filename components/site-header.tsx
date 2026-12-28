import Image from "next/image";
import Link from "next/link";
import logo from "@/public/dev-weekends.png";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="relative z-10 mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
      <Link href="/" className="rounded-lg p-1 focus-visible:outline-3">
        <Image src={logo} alt="Dev Weekends retreat, home" className="h-12 w-auto" priority />
      </Link>
      <SiteNav />
    </header>
  );
}
