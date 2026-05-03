import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BurnoutRadar – Slack-Based Team Burnout Prediction",
  description: "Detect team burnout before it happens. Analyze Slack message patterns, response times, and sentiment to protect your team."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="53b1cffa-fb16-4997-91c5-27119789f8d7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
