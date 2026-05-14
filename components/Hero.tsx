export default function Hero() {
  return (
    <section className="py-16 text-center px-6 border-b border-slate-200 dark:border-slate-800">
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
        AI ticket triage, in one API call.
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
        Paste any customer support ticket below. In ~30 seconds, watch our agent
        classify it, score sentiment, and draft a reply — all grounded in your
        team&apos;s SOPs.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href="#triage-app"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          Try the demo ↓
        </a>
        <a
          href="https://poc-backend-l1if.onrender.com/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium px-5 py-2.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
        >
          View API docs ↗
        </a>
      </div>
    </section>
  );
}
