import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="text-5xl leading-none font-semibold tracking-[-0.04em] sm:text-7xl">Page not found</h1>
      <p className="mt-4 text-lg text-muted-foreground">The link may be old or typed wrong.</p>
      <Link href="/" className={buttonVariants({ size: "lg", className: "mt-8" })}>
        Go to the home page
      </Link>
    </div>
  );
}
