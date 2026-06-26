"use client";

import { useState, useEffect } from "react";
import { createSupabaseClient, type Translation } from "@/lib/supabase";
import { LANGUAGES } from "@/lib/alphabets";
import Link from "next/link";
import { Trash2, Clock, Lock, Filter } from "lucide-react";
import type { AlienLanguage } from "@/lib/alphabets";

export default function HistoryPage() {
  const [translations, setTranslations] = useState<Translation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [filter, setFilter] = useState<AlienLanguage | "all">("all");
  const [deleting, setDeleting] = useState<string | null>(null);
  const supabase = createSupabaseClient();

  const load = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    setIsLoggedIn(!!user);
    if (!user) { setLoading(false); return; }

    let query = supabase
      .from("translations")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (filter !== "all") query = query.eq("language", filter);

    const { data } = await query;
    setTranslations(data ?? []);
    setLoading(false);
  };

  useEffect(() => { load(); }, [filter]);

  const handleDelete = async (id: string) => {
    setDeleting(id);
    await supabase.from("translations").delete().eq("id", id);
    setTranslations((prev) => prev.filter((t) => t.id !== id));
    setDeleting(null);
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <Lock size={40} className="mx-auto text-purple-500 opacity-50" />
        <h1 className="font-display font-bold text-3xl gradient-text">TRANSMISSION LOG</h1>
        <p className="text-slate-500">
          <Link href="/auth/login" className="text-purple-400 hover:underline">Sign in</Link>{" "}
          to view your saved translations.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/20 text-xs font-mono text-purple-400">
          <Clock size={12} />
          TRANSMISSION LOG
        </div>
        <h1 className="font-display font-black text-4xl gradient-text">HISTORY</h1>
        <p className="text-slate-500 text-sm">{translations.length} transmissions recorded</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <Filter size={14} className="text-slate-600" />
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
            filter === "all"
              ? "bg-purple-600/20 text-purple-300 border border-purple-500/30"
              : "text-slate-500 hover:text-slate-300 glass border border-white/5"
          }`}
        >
          ALL
        </button>
        {LANGUAGES.map((l) => (
          <button
            key={l.id}
            onClick={() => setFilter(l.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              filter === l.id
                ? "text-white border"
                : "text-slate-500 hover:text-slate-300 glass border border-white/5"
            }`}
            style={
              filter === l.id
                ? { background: `${l.glowColor}20`, borderColor: `${l.glowColor}60`, color: l.glowColor }
                : {}
            }
          >
            {l.icon} {l.name}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="glass rounded-xl p-5 animate-pulse">
              <div className="h-3 bg-purple-900/40 rounded w-1/4 mb-3" />
              <div className="h-4 bg-purple-900/30 rounded w-full mb-2" />
              <div className="h-4 bg-purple-900/20 rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : translations.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center space-y-4">
          <div className="text-5xl">📭</div>
          <p className="text-slate-500 font-mono text-sm">
            {filter === "all" ? "No transmissions found." : `No ${LANGUAGES.find((l) => l.id === filter)?.name} transmissions.`}
          </p>
          <Link href="/" className="inline-flex text-xs text-purple-400 hover:underline">
            Create your first translation →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {translations.map((t) => {
            const lang = LANGUAGES.find((l) => l.id === t.language);
            return (
              <div
                key={t.id}
                className="glass rounded-xl p-5 card-hover group"
                style={{ borderColor: `${lang?.glowColor ?? "#b545ff"}20` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{lang?.icon}</span>
                      <span
                        className="text-xs font-mono"
                        style={{ color: lang?.glowColor ?? "#b545ff" }}
                      >
                        {lang?.name ?? t.language}
                      </span>
                      <span className="text-slate-600 text-xs ml-auto font-mono">
                        {new Date(t.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed line-clamp-2">
                      {t.original_text}
                    </p>
                    <p
                      className="alien-text text-sm line-clamp-1 opacity-50 group-hover:opacity-80 transition-opacity"
                      style={{ color: lang?.glowColor ?? "#b545ff" }}
                    >
                      {t.translated_text}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(t.id)}
                    disabled={deleting === t.id}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/10 flex-shrink-0"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
