import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { EVENT } from "@/lib/retreat";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const title = `Dev Weekends ${EVENT.name}`;
const description = "Teams and live leaderboard for the Dev Weekends core team retreat.";

export const metadata: Metadata = {
  metadataBase: new URL("https://devweekends-retreat.vercel.app"),
  title: { default: title, template: "%s | Dev Weekends retreat" },
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
  // The site lists people by name, so it stays out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#182ab5" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="absolute top-2 left-2 z-20 -translate-y-20 rounded-lg bg-lime px-4 py-3 font-medium text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
