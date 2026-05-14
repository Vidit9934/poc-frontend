export type TicketIn = {
  ticket_id: string;
  customer_email: string;
  subject: string;
  body: string;
};

export type ToolCall = { tool: string; input: Record<string, unknown> };
export type SopChunk = { id: string; title: string };

export type TriageResponse = {
  ticket_id: string;
  processing_ms: number;
  model: string;
  tool_calls: ToolCall[];
  final_draft: string | null;
  classification:
    | "billing"
    | "technical"
    | "account"
    | "shipping"
    | "general"
    | null;
  sentiment_score: 1 | 2 | 3 | 4 | 5 | null;
  sop_chunks_used: SopChunk[];
  error: string | null;
};

export async function triage(input: TicketIn): Promise<TriageResponse> {
  const res = await fetch(`/api/triage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(
      (err as { detail?: string }).detail ?? `HTTP ${res.status}`
    );
  }

  return res.json() as Promise<TriageResponse>;
}

/** Fire-and-forget — wakes the Render free-tier backend on page load */
export function warmUp(): void {
  fetch(`/api/health`).catch(() => {});
}
