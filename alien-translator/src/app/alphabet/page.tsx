"use client";

import { useState } from "react";
import { LANGUAGES, getAlphabetTable, type AlienLanguage } from "@/lib/alphabets";

export default function AlphabetPage() {
  const [selectedLang, setSelectedLang] = useState<AlienLanguage>("galactic");
  const { en, ru } = getAlphabetTable(selectedLang);
  const lang = LANGUAGES.find((l) => l.id === selectedLang)!;

  const enEntries = Object.entries(en);
  const ruEntries = Object.entries(ru);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/20 text-xs font-mono text-purple-400">
          <span className="text-lg">{lang.icon}</span>
          GLYPH CODEX
        </div>
        <h1 className="font-display font-black text-4xl sm:text-5xl gradient-text">
          ALIEN ALPHABET
        </h1>
        <p className="text-slate-500 text-sm max-w-lg">
          Complete symbol reference for all three alien writing systems. Each character mapped to its
          corresponding human letter.
        </p>
      </div>

      {/* Language selector */}
      <div className="flex flex-wrap gap-3">
        {LANGUAGES.map((l) => (
          <button
            key={l.id}
            onClick={() => setSelectedLang(l.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
              selectedLang === l.id
                ? "glass-strong border border-purple-500/50 text-white"
                : "glass border border-white/5 text-slate-500 hover:text-slate-300 hover:border-white/15"
            }`}
            style={{
              boxShadow: selectedLang === l.id ? `0 0 20px ${l.glowColor}40` : "none",
            }}
          >
            <span>{l.icon}</span>
            {l.name}
          </button>
        ))}
      </div>

      {/* Language card */}
      <div
        className="glass rounded-2xl p-6"
        style={{ borderColor: `${lang.glowColor}30` }}
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">{lang.icon}</span>
          <div>
            <h2
              className="font-display font-bold text-xl"
              style={{ color: lang.glowColor }}
            >
              {lang.name}
            </h2>
            <p className="text-xs text-slate-600">{lang.description}</p>
          </div>
        </div>

        {/* English letters */}
        <div className="space-y-4 mb-8">
          <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
            English Alphabet (A–Z)
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
            {enEntries.map(([letter, symbol]) => (
              <div
                key={letter}
                className="glass rounded-xl p-3 text-center space-y-1 card-hover"
                style={{ borderColor: `${lang.glowColor}20` }}
              >
                <div className="text-slate-400 text-xs font-mono font-bold">{letter}</div>
                <div
                  className="alien-text text-lg leading-none"
                  style={{
                    color: lang.glowColor,
                    textShadow: `0 0 10px ${lang.glowColor}60`,
                  }}
                >
                  {symbol}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Russian letters */}
        <div className="space-y-4">
          <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
            Russian Alphabet (А–Я)
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
            {ruEntries.map(([letter, symbol]) => (
              <div
                key={letter}
                className="glass rounded-xl p-3 text-center space-y-1 card-hover"
                style={{ borderColor: `${lang.glowColor}20` }}
              >
                <div className="text-slate-400 text-xs font-mono font-bold">{letter}</div>
                <div
                  className="alien-text text-base leading-none"
                  style={{
                    color: lang.glowColor,
                    textShadow: `0 0 10px ${lang.glowColor}60`,
                  }}
                >
                  {symbol}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Special characters */}
      <div className="glass rounded-2xl p-6 space-y-4">
        <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
          Universal Symbols (Numbers & Punctuation)
        </h3>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {[
            ["0", "⓪"], ["1", "①"], ["2", "②"], ["3", "③"], ["4", "④"],
            ["5", "⑤"], ["6", "⑥"], ["7", "⑦"], ["8", "⑧"], ["9", "⑨"],
            [".", "·"], [",", "‚"], ["!", "‼"], ["?", "⁇"], [" ", "⎵"],
          ].map(([from, to]) => (
            <div key={from} className="glass rounded-xl p-3 text-center space-y-1">
              <div className="text-slate-400 text-xs font-mono font-bold">{from}</div>
              <div className="alien-text text-lg text-slate-300">{to}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
