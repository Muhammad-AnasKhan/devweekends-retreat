import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { isAdmin } from "@/lib/auth";
import { countPeople } from "@/lib/retreat";
import { readState } from "@/lib/store";
import { signOut } from "./actions";
import { PeoplePanel } from "./people-panel";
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
      <Tabs defaultValue="points" className="mt-8">
        <TabsList className="sm:w-fit">
          <TabsTrigger value="points">Points</TabsTrigger>
          <TabsTrigger value="people">
            People <span className="font-normal tabular-nums">{countPeople(teams)}</span>
          </TabsTrigger>
          <TabsTrigger value="teams">
            Teams <span className="font-normal tabular-nums">{teams.length}</span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="points" className="mt-6">
          <PointsPanel teams={teams} />
        </TabsContent>
        <TabsContent value="people" className="mt-6">
          <PeoplePanel teams={teams} />
        </TabsContent>
        <TabsContent value="teams" className="mt-6">
          <TeamsPanel teams={teams} />
        </TabsContent>
      </Tabs>
      <Toaster position="top-center" />
    </div>
  );
}
