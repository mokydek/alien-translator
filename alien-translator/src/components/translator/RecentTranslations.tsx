"use client";

import { useState, useEffect } from "react";
import { createSupabaseClient, type Translation } from "@/lib/supabase";
import { LANGUAGES } from "@/lib/alphabets";
import Link from "next/link";
import { Clock, Lock } from "lucide-react";

interface Props {
  limit?: number;
  userId?: string;
}

export function RecentTranslations({ limit = 4, userId }: Props) {
  const [translations, setTranslations] = useState<Translation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const supabase = createSupabaseClient();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      setIsLoggedIn(!!user);

      if (!user) {
        setLoading(false);
        return;
      }

      const query = supabase
        .from("translations")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(limit);

      if (userId) query.eq("user_id", userId);
      else query.eq("user_id", user.id);

      const { data } = await query;
      setTranslations(data ?? []);
      setLoading(false);
    };

    load();
  }, [limit, userId]);

  if (!isLoggedIn) {
    return (
      <div className="glass rounded-2xl p-8 text-center space-y-4">
        <Lock size={28} className="mx-auto text-purple-500 opacity-60" />
        <p className="text-slate-500 text-sm">
          <Link href="/auth/login" className="text-purple-400 hover:text-purple-300 underline underline-offset-2">
            Sign in
          </Link>{" "}
          to save and view your translation history.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Array.from({ length: limit }).map((_, i) => (
          <div key={i} className="glass rounded-xl p-5 animate-pulse space-y-3">
            <div className="h-3 bg-purple-900/50 rounded w-1/3" />
            <div className="h-4 bg-purple-900/30 rounded w-full" />
            <div className="h-4 bg-purple-900/30 rounded w-2/3" />
          </div>
        ))}
      </div>
    );
  }

  if (translations.length === 0) {
    return (
      <div className="glass rounded-2xl p-8 text-center space-y-3">
        <div className="text-4xl">📡</div>
        <p className="text-slate-500 text-sm font-mono">No transmissions recorded yet.</p>
        <p className="text-xs text-slate-600">Translate something and hit Save to keep it here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {translations.map((t) => {
          const lang = LANGUAGES.find((l) => l.id === t.language);
          return (
            <div
              key={t.id}
              className="glass rounded-xl p-5 card-hover space-y-3 group"
              style={{ borderColor: `${lang?.glowColor ?? "#b545ff"}30` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{lang?.icon ?? "◈"}</span>
                  <span
                    className="text-xs font-mono font-medium"
                    style={{ color: lang?.glowColor ?? "#b545ff" }}
                  >
                    {lang?.name ?? t.language}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-slate-600">
                  <Clock size={10} />
                  <span className="text-xs font-mono">
                    {new Date(t.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <p className="text-slate-300 text-sm line-clamp-2 leading-relaxed">
                {t.original_text}
              </p>

              <p
                className="alien-text text-sm line-clamp-1 opacity-70 group-hover:opacity-100 transition-opacity"
                style={{
                  color: lang?.glowColor ?? "#b545ff",
                  textShadow: `0 0 10px ${lang?.glowColor ?? "#b545ff"}50`,
                }}
              >
                {t.translated_text}
              </p>
            </div>
          );
        })}
      </div>

      {translations.length >= limit && (
        <div className="text-center">
          <Link
            href="/history"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-ghost text-sm text-slate-400 hover:text-purple-300"
          >
            View all transmissions →
          </Link>
        </div>
      )}
    </div>
  );
}
