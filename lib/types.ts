import type { TriageResponse, TicketIn } from "./api";

export type AppState =
  | { phase: "idle" }
  | { phase: "loading"; coldStart: boolean }
  | { phase: "result"; data: TriageResponse; ticket: TicketIn }
  | { phase: "error"; message: string };
