"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthForm } from "@/components/ui/AuthForm";
import { createSupabaseClient } from "@/lib/supabase";

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createSupabaseClient();

  const handleRegister = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) return { error: error.message };
    // Auto-login after registration if no email confirmation needed
    const { error: signInErr } = await supabase.auth.signInWithPassword({ email, password });
    if (!signInErr) {
      router.push("/");
      router.refresh();
    } else {
      // Email confirmation might be required
      router.push("/auth/login?msg=check-email");
    }
    return {};
  };

  return <AuthForm mode="register" onSubmit={handleRegister} />;
}
