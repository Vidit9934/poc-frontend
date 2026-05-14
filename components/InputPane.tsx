"use client";

import { useState } from "react";
import { CreditCard, Package, Lock, ShieldAlert } from "lucide-react";
import { SAMPLES } from "@/lib/samples";
import type { TicketIn } from "@/lib/api";

const ICON_MAP = {
  CreditCard,
  Package,
  Lock,
  ShieldAlert,
} as Record<string, React.ComponentType<{ className?: string }>>;

type Props = {
  onSubmit: (input: TicketIn) => void;
  loading: boolean;
};

const EMPTY_FORM = {
  customer_email: "",
  subject: "",
  body: "",
};

const inputClass =
  "w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 px-3 py-2 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 transition";

export default function InputPane({ onSubmit, loading }: Props) {
  const [form, setForm] = useState(EMPTY_FORM);

  function loadSample(index: number) {
    const { ticket } = SAMPLES[index];
    setForm({
      customer_email: ticket.customer_email,
      subject: ticket.subject,
      body: ticket.body,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({ ticket_id: `DEMO-${Date.now()}`, ...form });
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-5">
      {/* Sample chips */}
      <div>
        <p className="text-xs uppercase tracking-wide font-medium text-slate-500 mb-3">
          Try a sample ticket
        </p>
        <div className="flex flex-wrap gap-2">
          {SAMPLES.map((s, i) => {
            const Icon = ICON_MAP[s.icon];
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => loadSample(i)}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                {s.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-slate-400 mt-2 italic">
          Try the safety sample to see how the system handles malicious input.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="email"
            className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block"
          >
            Customer email
          </label>
          <input
            id="email"
            type="email"
            placeholder="customer@example.com"
            value={form.customer_email}
            onChange={(e) =>
              setForm((f) => ({ ...f, customer_email: e.target.value }))
            }
            className={inputClass}
            required
          />
        </div>

        <div>
          <label
            htmlFor="subject"
            className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block"
          >
            Subject
          </label>
          <input
            id="subject"
            type="text"
            placeholder="e.g. Refund for duplicate charge"
            value={form.subject}
            onChange={(e) =>
              setForm((f) => ({ ...f, subject: e.target.value }))
            }
            className={inputClass}
            required
          />
        </div>

        <div>
          <label
            htmlFor="body"
            className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block"
          >
            Ticket body
          </label>
          <textarea
            id="body"
            rows={7}
            placeholder="Paste the ticket body here..."
            value={form.body}
            onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
            className={`${inputClass} resize-none`}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          {loading ? "Triaging…" : "Triage ticket"}
        </button>
      </form>
    </div>
  );
}
