"use client";

import { useState, useCallback, useEffect } from "react";
import { translateText, LANGUAGES, type AlienLanguage } from "@/lib/alphabets";
import { createSupabaseClient } from "@/lib/supabase";
import {
  Copy, Trash2, Zap, CheckCheck, Save, ChevronRight
} from "lucide-react";

interface TranslatorProps {
  onTranslationSaved?: () => void;
}

export function Translator({ onTranslationSaved }: TranslatorProps) {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [selectedLang, setSelectedLang] = useState<AlienLanguage>("galactic");
  const [charCount, setCharCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [saveError, setSaveError] = useState("");
  const supabase = createSupabaseClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setIsLoggedIn(!!data.user);
    });
  }, []);

  const handleInput = useCallback(
    (text: string) => {
      setInputText(text);
      setCharCount(text.length);
      setSaved(false);
      setSaveError("");
      if (text.trim()) {
        setOutputText(translateText(text, selectedLang));
      } else {
        setOutputText("");
      }
    },
    [selectedLang]
  );

  const handleLangChange = (lang: AlienLanguage) => {
    setSelectedLang(lang);
    if (inputText.trim()) {
      setOutputText(translateText(inputText, lang));
    }
  };

  const handleCopy = async () => {
    if (!outputText) return;
    await navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
    setCharCount(0);
    setSaved(false);
    setSaveError("");
  };

  const handleSave = async () => {
    if (!inputText || !outputText) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setSaveError("Sign in to save translations");
      return;
    }
    const { error } = await supabase.from("translations").insert({
      user_id: user.id,
      original_text: inputText,
      translated_text: outputText,
      language: selectedLang,
    });
    if (error) {
      setSaveError("Failed to save. Try again.");
    } else {
      setSaved(true);
      onTranslationSaved?.();
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const currentLang = LANGUAGES.find((l) => l.id === selectedLang)!;

  return (
    <div className="space-y-6">
      {/* Language selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {LANGUAGES.map((lang) => (
          <button
            key={lang.id}
            onClick={() => handleLangChange(lang.id)}
            className={`relative p-4 rounded-xl text-left transition-all duration-300 group overflow-hidden ${
              selectedLang === lang.id
                ? "glass-strong border-purple-500/50"
                : "glass border-white/5 hover:border-white/15"
            }`}
            style={{
              boxShadow:
                selectedLang === lang.id
                  ? `0 0 25px ${lang.glowColor}, inset 0 1px 0 rgba(255,255,255,0.1)`
                  : "none",
            }}
          >
            {selectedLang === lang.id && (
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  background: `radial-gradient(circle at 30% 50%, ${lang.glowColor}, transparent 70%)`,
                }}
              />
            )}
            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">{lang.icon}</span>
                <span
                  className={`text-sm font-bold font-display tracking-wider ${
                    selectedLang === lang.id ? "gradient-text" : "text-slate-400"
                  }`}
                >
                  {lang.name}
                </span>
                {selectedLang === lang.id && (
                  <span className="ml-auto">
                    <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600">{lang.description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Translation panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Input */}
        <div className="glass rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-widest font-mono">
              Human Language
            </span>
            <span
              className={`text-xs font-mono ${
                charCount > 500 ? "text-red-400" : "text-slate-600"
              }`}
            >
              {charCount} / 1000
            </span>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => handleInput(e.target.value)}
            maxLength={1000}
            placeholder="Type your message here… (English or Russian)"
            rows={8}
            className="alien-input w-full rounded-xl p-4 text-base resize-none font-body leading-relaxed"
          />
          <div className="flex gap-2">
            <button
              onClick={handleClear}
              className="btn-ghost flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-500 hover:text-red-400"
            >
              <Trash2 size={14} />
              Clear
            </button>
          </div>
        </div>

        {/* Arrow (desktop) */}
        <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <ChevronRight size={24} className="text-purple-500 opacity-50" />
        </div>

        {/* Output */}
        <div
          className="rounded-2xl p-5 space-y-3 relative overflow-hidden"
          style={{
            background: `rgba(5, 0, 31, 0.6)`,
            border: `1px solid ${currentLang.glowColor}40`,
            backdropFilter: "blur(20px)",
          }}
        >
          {outputText && (
            <div
              className="absolute inset-0 opacity-5 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${currentLang.glowColor}, transparent 70%)`,
              }}
            />
          )}
          <div className="relative flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-widest font-mono"
              style={{ color: currentLang.glowColor }}>
              {currentLang.icon} {currentLang.name}
            </span>
          </div>
          <div
            className="alien-text min-h-[180px] text-lg leading-loose relative"
            style={{
              color: outputText ? currentLang.glowColor : "rgba(100,100,120,0.4)",
              textShadow: outputText ? `0 0 15px ${currentLang.glowColor}60` : "none",
              wordBreak: "break-all",
            }}
          >
            {outputText || (
              <span className="text-slate-700 text-base font-body alien-text">
                ◌ · · · transmission awaiting · · · ◌
              </span>
            )}
          </div>

          {/* Action buttons */}
          {outputText && (
            <div className="relative flex gap-2 pt-2 border-t border-white/5">
              <button
                onClick={handleCopy}
                className="btn-ghost flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
                style={{ color: copied ? "#00ffea" : "#94a3b8" }}
              >
                {copied ? <CheckCheck size={14} /> : <Copy size={14} />}
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                onClick={handleSave}
                className="btn-ghost flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
                style={{ color: saved ? "#b545ff" : "#94a3b8" }}
              >
                {saved ? <CheckCheck size={14} /> : <Save size={14} />}
                {saved ? "Saved!" : "Save"}
              </button>
              {saveError && (
                <span className="text-xs text-red-400 self-center ml-1">{saveError}</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Translation status bar */}
      {inputText && (
        <div className="glass rounded-xl px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-mono text-green-400">SIGNAL ACTIVE</span>
          </div>
          <div className="divider-glow flex-1" />
          <span className="text-xs font-mono text-slate-600">
            {charCount} glyphs encoded · {currentLang.name}
          </span>
          <Zap size={12} className="text-yellow-400" />
        </div>
      )}
    </div>
  );
}
