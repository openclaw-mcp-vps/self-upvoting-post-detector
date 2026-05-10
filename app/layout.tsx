import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VoteGuard – Detect Suspicious Voting Patterns",
  description: "Browser extension that analyzes voting patterns, timing, and user behavior to flag potentially manipulated posts across Reddit, HN, and other platforms."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7df81432-a301-4002-8424-af725a752d37"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
