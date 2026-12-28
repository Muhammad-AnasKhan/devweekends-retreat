import { redirect } from "next/navigation";
import { OPEN_ACTIVITIES } from "@/lib/activities";

/** The header links here, and it always leads to the newest open activity. */
export default function ActivitiesPage() {
  redirect(`/activities/${OPEN_ACTIVITIES[OPEN_ACTIVITIES.length - 1].id}`);
}
