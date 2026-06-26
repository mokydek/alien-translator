"use client";

import { useRouter } from "next/navigation";
import { AuthForm } from "@/components/ui/AuthForm";
import { createSupabaseClient } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createSupabaseClient();

  const handleLogin = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    router.push("/");
    router.refresh();
    return {};
  };

  return <AuthForm mode="login" onSubmit={handleLogin} />;
}
