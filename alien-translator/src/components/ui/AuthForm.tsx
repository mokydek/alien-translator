"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";

interface AuthFormProps {
  mode: "login" | "register" | "forgot";
  onSubmit: (email: string, password: string) => Promise<{ error?: string }>;
  loading?: boolean;
}

export function AuthForm({ mode, onSubmit, loading: externalLoading }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const result = await onSubmit(email, password);

    setLoading(false);
    if (result.error) {
      setError(result.error);
    } else if (mode === "forgot") {
      setSuccess("Reset email sent! Check your inbox.");
    }
  };

  const titles = {
    login: { title: "SIGN IN", sub: "Access your galactic profile" },
    register: { title: "JOIN THE FLEET", sub: "Create your crew account" },
    forgot: { title: "RECOVER ACCESS", sub: "We'll send a reset link" },
  };

  const { title, sub } = titles[mode];

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        {/* Card */}
        <div className="glass-strong rounded-2xl p-8 space-y-6 relative overflow-hidden">
          {/* Glow effect */}
          <div className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ background: "radial-gradient(circle at 50% 0%, #b545ff, transparent 60%)" }} />

          {/* Header */}
          <div className="relative text-center space-y-2">
            <div className="text-4xl mb-3">🛸</div>
            <h1 className="font-display font-black text-2xl gradient-text">{title}</h1>
            <p className="text-slate-500 text-sm">{sub}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-500 uppercase tracking-widest block">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="crew@galaxy.space"
                className="alien-input w-full px-4 py-3 rounded-xl text-sm"
              />
            </div>

            {mode !== "forgot" && (
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-500 uppercase tracking-widest block">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    placeholder="Min. 6 characters"
                    className="alien-input w-full px-4 py-3 pr-10 rounded-xl text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            {/* Error / Success messages */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                <p className="text-red-400 text-xs font-mono">{error}</p>
              </div>
            )}
            {success && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3">
                <p className="text-green-400 text-xs font-mono">{success}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 rounded-xl text-sm font-medium text-white flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : null}
              {loading
                ? "Processing…"
                : mode === "login"
                ? "Sign In"
                : mode === "register"
                ? "Create Account"
                : "Send Reset Email"}
            </button>
          </form>

          {/* Footer links */}
          <div className="relative text-center space-y-2 text-xs text-slate-600 font-mono">
            {mode === "login" && (
              <>
                <p>
                  <Link href="/auth/forgot-password" className="text-slate-500 hover:text-purple-400 transition-colors">
                    Forgot password?
                  </Link>
                </p>
                <p>
                  No account?{" "}
                  <Link href="/auth/register" className="text-purple-400 hover:text-purple-300 transition-colors">
                    Join the fleet →
                  </Link>
                </p>
              </>
            )}
            {mode === "register" && (
              <p>
                Already a crew member?{" "}
                <Link href="/auth/login" className="text-purple-400 hover:text-purple-300 transition-colors">
                  Sign in →
                </Link>
              </p>
            )}
            {mode === "forgot" && (
              <p>
                <Link href="/auth/login" className="text-purple-400 hover:text-purple-300 transition-colors">
                  ← Back to sign in
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
