"use client";

import { useState, useEffect } from "react";
import { createSupabaseClient, type Translation } from "@/lib/supabase";
import { LANGUAGES } from "@/lib/alphabets";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { Mail, Calendar, Globe, Star, Lock } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [translations, setTranslations] = useState<Translation[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createSupabaseClient();

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (!user) { setLoading(false); return; }

      const { data } = await supabase
        .from("translations")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      setTranslations(data ?? []);
      setLoading(false);
    };
    load();
  }, []);

  if (!loading && !user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <Lock size={40} className="mx-auto text-purple-500 opacity-50" />
        <h1 className="font-display font-bold text-3xl gradient-text">CREW PROFILE</h1>
        <p className="text-slate-500">
          <Link href="/auth/login" className="text-purple-400 hover:underline">Sign in</Link>{" "}
          to view your profile.
        </p>
      </div>
    );
  }

  // Compute favorite language
  const langCounts = translations.reduce<Record<string, number>>((acc, t) => {
    acc[t.language] = (acc[t.language] ?? 0) + 1;
    return acc;
  }, {});
  const favLangId = Object.entries(langCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
  const favLang = LANGUAGES.find((l) => l.id === favLangId);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/20 text-xs font-mono text-purple-400">
          <Star size={12} />
          CREW PROFILE
        </div>
        <h1 className="font-display font-black text-4xl gradient-text">MY PROFILE</h1>
      </div>

      {loading ? (
        <div className="glass rounded-2xl p-8 animate-pulse space-y-4">
          <div className="h-4 bg-purple-900/40 rounded w-1/3" />
          <div className="h-4 bg-purple-900/30 rounded w-1/2" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* User info */}
          <div className="md:col-span-2 glass rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                  boxShadow: "0 0 30px rgba(124, 58, 237, 0.4)",
                }}
              >
                {user?.email?.[0]?.toUpperCase() ?? "?"}
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-slate-200">
                  {user?.email?.split("@")[0]}
                </h2>
                <p className="text-xs font-mono text-slate-600">Galactic Crew Member</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: user?.email ?? "",
                  color: "#b545ff",
                },
                {
                  icon: Calendar,
                  label: "Member since",
                  value: new Date(user?.created_at ?? "").toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }),
                  color: "#00d4ff",
                },
                {
                  icon: Globe,
                  label: "Translations",
                  value: `${translations.length} transmissions`,
                  color: "#00ffea",
                },
                ...(favLang
                  ? [
                      {
                        icon: Star,
                        label: "Favourite language",
                        value: `${favLang.icon} ${favLang.name} (${langCounts[favLangId!]} uses)`,
                        color: favLang.glowColor,
                      },
                    ]
                  : []),
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="flex items-center gap-4 p-3 glass rounded-xl">
                  <Icon size={16} style={{ color }} />
                  <div>
                    <p className="text-xs text-slate-600 font-mono">{label}</p>
                    <p className="text-sm text-slate-200">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
              Language Stats
            </h3>
            {LANGUAGES.map((l) => {
              const count = langCounts[l.id] ?? 0;
              const pct = translations.length > 0 ? (count / translations.length) * 100 : 0;
              return (
                <div key={l.id} className="glass rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-mono" style={{ color: l.glowColor }}>
                      {l.icon} {l.name}
                    </span>
                    <span className="text-xs text-slate-500">{count}</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        background: l.glowColor,
                        boxShadow: `0 0 6px ${l.glowColor}`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent */}
      {translations.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
              Recent Transmissions
            </h3>
            <Link href="/history" className="text-xs text-purple-400 hover:underline font-mono">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {translations.slice(0, 3).map((t) => {
              const lang = LANGUAGES.find((l) => l.id === t.language);
              return (
                <div key={t.id} className="glass rounded-xl p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{lang?.icon}</span>
                    <span className="text-xs font-mono" style={{ color: lang?.glowColor }}>
                      {lang?.name}
                    </span>
                    <span className="ml-auto text-xs text-slate-600 font-mono">
                      {new Date(t.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm line-clamp-1">{t.original_text}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
