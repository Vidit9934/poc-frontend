"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, Check } from "lucide-react";
import type { TriageResponse } from "@/lib/api";

type Props = {
  data: TriageResponse;
  email: string;
  subject: string;
};

export default function DraftedReply({ data, email, subject }: Props) {
  const [copied, setCopied] = useState(false);

  if (!data.final_draft) return null;

  function handleCopy() {
    navigator.clipboard.writeText(data.final_draft!).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleApprove() {
    // Decorative in this demo
    alert("Demo only: In a real integration, this would send the email.");
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm overflow-hidden">
      {/* Email composer header */}
      <div className="border-b border-slate-200 dark:border-slate-700 px-4 py-3 bg-slate-50 dark:bg-slate-900 space-y-0.5 text-sm text-slate-600 dark:text-slate-400">
        <p>
          <span className="font-medium text-slate-700 dark:text-slate-300">
            To:
          </span>{" "}
          {email}
        </p>
        <p>
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Subject:
          </span>{" "}
          Re: {subject}
        </p>
      </div>

      {/* Draft body */}
      <div className="px-4 py-5">
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {data.final_draft}
          </ReactMarkdown>
        </div>
      </div>

      {/* Action footer */}
      <div className="border-t border-slate-200 dark:border-slate-700 px-4 py-3 bg-slate-50 dark:bg-slate-900 flex gap-2">
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          {copied ? (
            <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          {copied ? "Copied!" : "Copy reply"}
        </button>
        <button
          onClick={handleApprove}
          className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          Approve &amp; send
        </button>
      </div>
    </div>
  );
}
