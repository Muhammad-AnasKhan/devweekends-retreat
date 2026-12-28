import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { isAdmin } from "@/lib/auth";
import { readState } from "@/lib/store";
import { signOut } from "./actions";
import { PointsPanel } from "./points-panel";
import { SignInForm } from "./sign-in-form";
import { TeamsPanel } from "./teams-panel";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  if (!(await isAdmin())) {
    return (
      <div className="mx-auto w-full max-w-md px-4 pt-8 pb-16 sm:pt-16">
        <h1 className="text-4xl leading-none font-semibold tracking-[-0.03em]">Admin</h1>
        <p className="mt-3 text-muted-foreground">Sign in to change teams and points.</p>
        <SignInForm />
      </div>
    );
  }

  const { teams } = await readState();
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 lg:pb-24">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl leading-none font-semibold tracking-[-0.03em]">Admin</h1>
        <form action={signOut}>
          <Button type="submit" variant="ghost" className="-mr-4">
            Sign out
          </Button>
        </form>
      </div>
      <PointsPanel teams={teams} />
      <TeamsPanel teams={teams} />
      <Toaster position="top-center" />
    </div>
  );
}
