"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { TriageResponse } from "@/lib/api";

export default function AgentTrace({ data }: { data: TriageResponse }) {
  const [open, setOpen] = useState(false);

  if (!data.tool_calls.length) return null;

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-50 w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
      >
        {open ? (
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        )}
        Agent trace
      </button>

      {open && (
        <div className="mt-3 flex flex-col gap-4">
          {data.tool_calls.map((call, i) => (
            <div key={i} className="flex gap-3">
              {/* Step indicator + connector */}
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </div>
                {i < data.tool_calls.length - 1 && (
                  <div className="w-px flex-1 bg-slate-200 dark:bg-slate-700 mt-1" />
                )}
              </div>

              {/* Step content */}
              <div className="flex-1 pb-2 min-w-0">
                <p className="text-xs font-medium font-mono text-slate-600 dark:text-slate-400 mb-1">
                  {call.tool}
                </p>
                <pre className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap break-words max-h-64 overflow-auto">
                  {JSON.stringify(call.input, null, 2)}
                </pre>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
