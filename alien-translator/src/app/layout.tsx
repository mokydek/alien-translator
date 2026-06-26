"use client";

import "./globals.css";
import { ReactNode } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { StarsBackground } from "@/components/layout/StarsBackground";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>Alien Translator — Decode the Cosmos</title>
        <meta name="description" content="Translate your words into 3 alien languages from across the galaxy" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🛸</text></svg>" />
      </head>
      <body className="min-h-screen relative">
        {/* Animated background */}
        <div className="fixed inset-0 bg-space-gradient z-0" />
        <div className="fixed inset-0 grid-overlay z-0" />
        <StarsBackground />
        <div className="scan-line" />

        {/* Content */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navigation />
          <main className="flex-1">{children}</main>
          <footer className="text-center py-6 text-slate-600 text-sm font-mono">
            <span className="text-neon-purple">◈</span> ALIEN TRANSLATOR v2.1 ·{" "}
            <span className="gradient-text">Galactic Communication Protocol</span>{" "}
            <span className="text-neon-purple">◈</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
