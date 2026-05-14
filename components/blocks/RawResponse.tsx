"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Code, Copy, Check } from "lucide-react";
import type { TriageResponse } from "@/lib/api";

export default function RawResponse({ data }: { data: TriageResponse }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const json = JSON.stringify(data, null, 2);

  function handleCopy() {
    navigator.clipboard.writeText(json).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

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
        <Code className="h-4 w-4" aria-hidden="true" />
        Raw API response
      </button>

      {open && (
        <div className="mt-3 relative">
          <button
            onClick={handleCopy}
            aria-label="Copy raw response"
            className="absolute top-2 right-2 p-1.5 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
          <pre className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 pr-10 text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap break-words overflow-auto max-h-80">
            {json}
          </pre>
        </div>
      )}
    </div>
  );
}
