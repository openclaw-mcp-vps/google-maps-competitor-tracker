import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MapWatch – Track Competitor Locations & Reviews",
  description: "Monitor competitor business listings on Google Maps for new locations, review changes, and ranking shifts. Built for local business owners and franchises."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0bb4a4ba-2fd9-469c-b1d8-03d9e564ad03"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
