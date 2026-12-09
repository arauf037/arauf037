"use client";
import { createContext, useContext, useEffect, useRef } from "react";

/** Something on the current screen she hasn't opened yet. "Next" does this first, then moves on. */
export type Step = { label: string; run: () => void };

type Ctx = { set: (s: Step | null) => void; advance: () => void };
export const StepContext = createContext<Ctx>({ set: () => {}, advance: () => {} });

/** Register the screen's pending step (or null when everything on it has been opened). */
export function usePendingStep(step: Step | null) {
  const { set } = useContext(StepContext);
  const run = useRef(step?.run);
  run.current = step?.run;
  const label = step?.label ?? null;
  useEffect(() => {
    set(label ? { label, run: () => run.current?.() } : null);
  }, [label, set]);
  useEffect(() => () => set(null), [set]);
}

/** Go to the next screen (e.g. "Continue" at the end of the film). */
export const useAdvance = () => useContext(StepContext).advance;
