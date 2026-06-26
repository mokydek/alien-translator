"use client";

import { useState, useCallback } from "react";
import { Translator } from "@/components/translator/Translator";
import { RecentTranslations } from "@/components/translator/RecentTranslations";
import { Zap, Globe, Shield } from "lucide-react";

export default function HomePage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSaved = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* Hero */}
      <div className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/20 text-xs font-mono text-purple-400 mb-4">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          GALACTIC COMMUNICATION PROTOCOL v2.1
        </div>

        <h1 className="font-display font-black text-5xl sm:text-7xl leading-none tracking-tight">
          <span className="gradient-text">ALIEN</span>
          <br />
          <span className="text-slate-200">TRANSLATOR</span>
        </h1>

        <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
          Convert your words into three distinct alien languages — Galactic Alpha, Nebula Script,
          and Ancient Xor. Real-time encoding. Zero data loss.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 pt-2">
          {[
            { icon: Globe, label: "3 Alien Languages", value: "ACTIVE" },
            { icon: Zap, label: "Real-time Translation", value: "INSTANT" },
            { icon: Shield, label: "Translations Saved", value: "SECURE" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-2 text-slate-500">
              <Icon size={14} className="text-purple-400" />
              <span className="text-xs font-mono">
                <span className="text-purple-300">{value}</span> · {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="divider-glow" />

      {/* Translator */}
      <section>
        <Translator onTranslationSaved={handleSaved} />
      </section>

      {/* Divider */}
      <div className="divider-glow" />

      {/* Recent translations */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-2 h-6 rounded-full bg-gradient-to-b from-purple-500 to-blue-500" />
          <h2 className="font-display font-bold text-xl text-slate-200 tracking-wider">
            RECENT TRANSMISSIONS
          </h2>
        </div>
        <RecentTranslations key={refreshKey} limit={4} />
      </section>
    </div>
  );
}
