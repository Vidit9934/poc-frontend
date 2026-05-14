"use client";

import { useEffect, useState } from "react";
import { warmUp, triage, type TicketIn } from "@/lib/api";
import type { AppState } from "@/lib/types";
import InputPane from "./InputPane";
import ResultPane from "./ResultPane";

const COLD_START_THRESHOLD_MS = 35_000;

export default function TriageApp() {
  const [state, setState] = useState<AppState>({ phase: "idle" });
  const [lastInput, setLastInput] = useState<TicketIn | null>(null);

  // Warm up the Render backend on page load
  useEffect(() => {
    warmUp();
  }, []);

  async function handleSubmit(input: TicketIn) {
    setLastInput(input);
    setState({ phase: "loading", coldStart: false });

    const coldStartTimer = setTimeout(() => {
      setState((s) =>
        s.phase === "loading" ? { phase: "loading", coldStart: true } : s
      );
    }, COLD_START_THRESHOLD_MS);

    try {
      const data = await triage(input);
      clearTimeout(coldStartTimer);
      setState({ phase: "result", data, ticket: input });
    } catch (err) {
      clearTimeout(coldStartTimer);
      const message =
        err instanceof Error ? err.message : "Unknown error occurred";
      setState({ phase: "error", message });
    }
  }

  function handleRetry() {
    if (lastInput) handleSubmit(lastInput);
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <InputPane
          onSubmit={handleSubmit}
          loading={state.phase === "loading"}
        />
        <ResultPane state={state} onRetry={handleRetry} />
      </div>
    </section>
  );
}
