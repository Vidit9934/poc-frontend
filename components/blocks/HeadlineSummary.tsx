import type { TriageResponse } from "@/lib/api";

const CATEGORY_COLORS: Record<string, string> = {
  billing:
    "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
  shipping:
    "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
  account:
    "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400",
  technical:
    "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
  general:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
};

const SENTIMENT_COLORS: Record<number, string> = {
  1: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
  2: "bg-lime-100 text-lime-700 dark:bg-lime-950 dark:text-lime-400",
  3: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-400",
  4: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
  5: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
};

export default function HeadlineSummary({ data }: { data: TriageResponse }) {
  const { classification, sentiment_score, processing_ms } = data;

  const summary =
    classification && sentiment_score
      ? `This ticket is a ${classification} issue, sentiment ${sentiment_score}/5.`
      : "Ticket triaged by the AI agent.";

  return (
    <div>
      <p className="text-base font-semibold text-slate-900 dark:text-slate-50 mb-3">
        {summary}
      </p>
      <div className="flex flex-wrap gap-2">
        {classification && (
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${
              CATEGORY_COLORS[classification] ?? CATEGORY_COLORS.general
            }`}
          >
            {classification}
          </span>
        )}

        {sentiment_score && (
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full ${
              SENTIMENT_COLORS[sentiment_score] ?? ""
            }`}
          >
            Sentiment {sentiment_score}/5
          </span>
        )}

        {processing_ms > 0 && (
          <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 tabular-nums">
            Drafted in {(processing_ms / 1000).toFixed(1)}s
          </span>
        )}
      </div>
    </div>
  );
}
