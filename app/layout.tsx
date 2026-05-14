import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://triage-demo.vercel.app"),
  title: "Triage — AI ticket classification, sentiment & reply drafting",
  description:
    "Paste a customer support ticket. Watch our agent classify it, score sentiment, and draft a reply in seconds. Live demo.",
  openGraph: {
    title: "Triage — AI Ticket Demo",
    description: "Live AI customer support triage demo.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Inline script prevents dark-mode flash on load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.theme==='dark'||(!('theme' in localStorage)&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(_){}`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
