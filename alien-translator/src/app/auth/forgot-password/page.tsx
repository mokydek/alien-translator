"use client";

import { AuthForm } from "@/components/ui/AuthForm";
import { createSupabaseClient } from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const supabase = createSupabaseClient();

  const handleReset = async (email: string, _password: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });
    if (error) return { error: error.message };
    return {};
  };

  return <AuthForm mode="forgot" onSubmit={handleReset} />;
}
