import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TriageApp from "@/components/TriageApp";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <div id="triage-app">
          <TriageApp />
        </div>
      </main>
      <footer className="border-t border-slate-200 dark:border-slate-800 py-4 text-center text-sm text-slate-500">
        Built as a proof of concept. Not for production use.{" "}
        <span aria-hidden="true">·</span>{" "}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-slate-900 dark:hover:text-slate-100"
        >
          View source on GitHub
        </a>
      </footer>
    </div>
  );
}
