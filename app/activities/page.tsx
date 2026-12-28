import type { Metadata } from "next";
import { Telescope, EyeOff } from "lucide-react";
import { ActivityTimer } from "./timer";

export const metadata: Metadata = { title: "Activities" };

const activities = [
  {
    id: "vision-2126",
    title: "Vision 2126",
    icon: Telescope,
    color: "bg-lime",
    minutes: 45,
    prompt: "How can Muslims become a global superpower within three generations?",
    steps: [
      ["Brainstorm for 10–15 minutes", "Identify the core problems holding us back. Choose the ones your team can tackle."],
      ["Build a three-generation plan", "What can we start, what can our children expand, and what could our grandchildren achieve? Explain what makes the plan feasible."],
      ["Present for 3–5 minutes per team", "Demonstrate your solution. Judges rank the demos on how clearly they address the problems, the proposed solutions and their feasibility."],
    ],
  },
  {
    id: "eyeblinder",
    title: "Brotherhood Blind",
    icon: EyeOff,
    color: "bg-[#5adccc]",
    minutes: 30,
    prompt: "Can your team guide one blindfolded teammate to the finish using only your voices?",
    steps: [
      ["Choose one walker", "One volunteer per team wears a blindfold. The host marks the start and finish on level ground with soft obstacles."],
      ["Guide by voice", "Use short instructions from the walker’s perspective. Walk slowly. A spotter stays close and can stop the attempt for safety."],
      ["Reach the finish", "If the walker touches any obstacle, they’re out and the attempt ends. Cross the finish line without contact to complete the course."],
    ],
  },
];

export default function ActivitiesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12">
      <h1 className="text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">Activities</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Timers run on this device only. Keep this page open during the round.
      </p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {activities.map(({ id, title, icon: Icon, color, minutes, prompt, steps }) => (
          <section key={id} id={id} aria-label={title}
            className="paper flex flex-col overflow-hidden rounded-2xl border-3 border-ink bg-background">
            <header className={`flex items-center gap-3 border-b-3 border-ink p-5 ${color}`}>
              <Icon aria-hidden className="size-7 shrink-0" />
              <h2 className="flex-1 text-2xl font-semibold tracking-tight">{title}</h2>
              <span className="text-sm font-semibold">{minutes} min</span>
            </header>
            <div className="flex-1 p-5 sm:p-6">
              <p className="text-xl font-medium tracking-tight">{prompt}</p>
              <ol className="mt-6 space-y-5">
                {steps.map(([label, detail], i) => (
                  <li key={label} className="flex gap-3">
                    <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full font-semibold ${color}`}>{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-semibold">{label}</h3>
                      <p className="mt-1 text-muted-foreground">{detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <ActivityTimer minutes={minutes} />
          </section>
        ))}
      </div>
    </div>
  );
}
