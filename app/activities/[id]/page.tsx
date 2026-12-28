import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OPEN_ACTIVITIES } from "@/lib/activities";
import { ActivityTimer } from "./timer";

export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return OPEN_ACTIVITIES.map(({ id }) => ({ id }));
}

async function findActivity(params: Promise<{ id: string }>) {
  const { id } = await params;
  return OPEN_ACTIVITIES.find((activity) => activity.id === id) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/activities/[id]">): Promise<Metadata> {
  return { title: (await findActivity(params)).name };
}

export default async function ActivityPage({ params }: PageProps<"/activities/[id]">) {
  const activity = await findActivity(params);
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:pb-24">
      {OPEN_ACTIVITIES.length > 1 && (
        <nav aria-label="Activities" className="-mx-3 mb-4 flex flex-wrap">
          {OPEN_ACTIVITIES.map(({ id, name }) => (
            <Link
              key={id}
              href={`/activities/${id}`}
              aria-current={id === activity.id ? "page" : undefined}
              className="flex h-11 items-center rounded-lg px-3 font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-3 aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:decoration-lime aria-[current=page]:decoration-3 aria-[current=page]:underline-offset-8"
            >
              {name}
            </Link>
          ))}
        </nav>
      )}
      <h1 className="text-5xl leading-none font-semibold tracking-[-0.04em] sm:text-7xl">{activity.name}</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Activity {activity.number}, {activity.points} points, {activity.minutes} minutes
      </p>

      <div className="mt-8 grid items-start gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="paper rounded-2xl border-3 border-ink bg-background p-5 sm:p-8">
          <p className="max-w-[20ch] text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
            {activity.prompt}
          </p>
          {activity.message && (
            <p className="mt-6 rounded-lg border-2 border-dashed border-ink p-4 font-mono text-lg leading-relaxed sm:text-xl">
              {activity.message}
            </p>
          )}
          <div className="mt-8 grid gap-8 border-t pt-6 sm:mt-10 sm:grid-cols-2 sm:pt-8">
            {activity.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-semibold tracking-[-0.01em]">{section.title}</h2>
                <dl className="mt-4 flex flex-col gap-4">
                  {section.items.map((item) => (
                    <div key={item.title}>
                      <dt className="font-medium">{item.title}</dt>
                      <dd className="mt-0.5 text-pretty text-muted-foreground">{item.text}</dd>
                      {item.hint && (
                        <dd>
                          <details>
                            <summary className="w-fit cursor-pointer rounded-lg py-2.5 font-medium underline underline-offset-4 focus-visible:outline-3">
                              Challenge done, show the hint
                            </summary>
                            <p className="rounded-lg bg-lime p-3 font-medium">{item.hint}</p>
                          </details>
                        </dd>
                      )}
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
        <ActivityTimer id={activity.id} minutes={activity.minutes} />
      </div>
    </div>
  );
}
