"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { AppState } from "@/lib/types";
import LoadingSteps from "./LoadingSteps";
import HeadlineSummary from "./blocks/HeadlineSummary";
import DraftedReply from "./blocks/DraftedReply";
import SourcesCited from "./blocks/SourcesCited";
import AgentTrace from "./blocks/AgentTrace";
import RawResponse from "./blocks/RawResponse";

export default function ResultPane({
  state,
  onRetry,
}: {
  state: AppState;
  onRetry?: () => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 min-h-[420px] flex flex-col min-w-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-auto">
      <AnimatePresence mode="wait">
        {/* Idle */}
        {state.phase === "idle" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex items-center justify-center text-center"
          >
            <div>
              <p className="text-lg font-medium text-slate-400 dark:text-slate-500">
                Triage a ticket to see results here →
              </p>
              <p className="text-sm text-slate-300 dark:text-slate-600 mt-1">
                Results will appear in this pane
              </p>
            </div>
          </motion.div>
        )}

        {/* Loading */}
        {state.phase === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <LoadingSteps coldStart={state.coldStart} />
          </motion.div>
        )}

        {/* Error */}
        {state.phase === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex items-center justify-center"
          >
            <div className="text-center space-y-3">
              <div
                role="alert"
                className="rounded-lg bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 text-sm"
              >
                Couldn&apos;t reach the server. Try again.
              </div>
              {onRetry && (
                <button
                  onClick={onRetry}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                >
                  Retry
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* Result */}
        {state.phase === "result" && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Partial-error callout (HTTP 200 but error field populated) */}
            {state.data.error && (
              <div
                role="alert"
                className="rounded-lg bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-400 px-4 py-3 text-sm"
              >
                The agent reported an issue: {state.data.error}
              </div>
            )}

            {[
              <HeadlineSummary key="summary" data={state.data} />,
              <DraftedReply
                key="draft"
                data={state.data}
                email={state.ticket.customer_email}
                subject={state.ticket.subject}
              />,
              <SourcesCited key="sources" data={state.data} />,
              <AgentTrace key="trace" data={state.data} />,
              <RawResponse key="raw" data={state.data} />,
            ].map((block, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
              >
                {block}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
