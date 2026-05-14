import { FileText } from "lucide-react";
import type { TriageResponse } from "@/lib/api";

export default function SourcesCited({ data }: { data: TriageResponse }) {
  if (!data.sop_chunks_used.length) return null;

  return (
    <div>
      <p className="text-sm font-semibold text-slate-900 dark:text-slate-50 mb-3">
        Drafted using these SOPs
      </p>
      <div className="flex flex-col gap-2">
        {data.sop_chunks_used.map((sop) => (
          <div
            key={sop.id}
            className="flex items-center gap-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2.5"
          >
            <FileText
              className="h-4 w-4 text-slate-400 flex-shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {sop.title}
              </p>
              <p className="text-xs text-slate-400">ID: {sop.id}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
