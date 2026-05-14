"use client";

import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";

const STEPS = [
  "Embedding ticket and retrieving SOPs…",
  "Classifying ticket…",
  "Scoring sentiment…",
  "Drafting response…",
];

// Cumulative delay from start before each step becomes active
const STEP_DELAYS_MS = [0, 2_000, 8_000, 18_000];

export default function LoadingSteps({ coldStart }: { coldStart: boolean }) {
  const [activeStep, setActiveStep] = useState(0);
  const [doneAt, setDoneAt] = useState<Record<number, number>>({});

  useEffect(() => {
    const start = Date.now();

    const timers = STEP_DELAYS_MS.slice(1).map((delay, i) =>
      setTimeout(() => {
        setActiveStep(i + 1);
        setDoneAt((d) => ({ ...d, [i]: (Date.now() - start) / 1000 }));
      }, delay)
    );

    // Mark step 0 start time
    setDoneAt({});

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col gap-3 py-4" aria-live="polite" aria-atomic="false">
      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
        Classifying…
      </p>

      {STEPS.map((step, i) => {
        const done = i < activeStep;
        const active = i === activeStep;
        const pending = i > activeStep;

        return (
          <div
            key={step}
            className={`flex items-center gap-3 text-sm transition-opacity duration-300 ${
              pending ? "opacity-30" : "opacity-100"
            } ${
              done || active
                ? "text-slate-700 dark:text-slate-300"
                : "text-slate-400 dark:text-slate-500"
            }`}
          >
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
              {done ? (
                <Check className="h-4 w-4 text-emerald-500" aria-label="Done" />
              ) : active ? (
                <Loader2
                  className="h-4 w-4 text-indigo-500 animate-spin"
                  aria-label="In progress"
                />
              ) : (
                <span
                  className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600 inline-block"
                  aria-label="Pending"
                />
              )}
            </span>

            <span className="flex-1">{step}</span>

            {done && doneAt[i] !== undefined && (
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {doneAt[i].toFixed(1)}s
              </span>
            )}
          </div>
        );
      })}

      {coldStart && (
        <p className="text-xs text-amber-600 dark:text-amber-400 mt-3">
          Starting up the engine — first request takes a bit longer…
        </p>
      )}
    </div>
  );
}
