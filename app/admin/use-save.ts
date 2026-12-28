"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import type { ActionResult } from "./actions";

/** Runs an admin action, reports the result, and says whether it is still saving. */
export function useSave() {
  const [saving, startTransition] = useTransition();
  function save(action: () => Promise<ActionResult>, onSaved?: () => void) {
    startTransition(async () => {
      try {
        const result = await action();
        if (result.ok) {
          toast.success(result.message);
          onSaved?.();
        } else {
          toast.error(result.message);
        }
      } catch {
        toast.error("That did not save. Check your connection and try again.");
      }
    });
  }
  return { saving, save };
}
