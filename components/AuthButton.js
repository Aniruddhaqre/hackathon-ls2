"use client";

import { Loader2, LogIn, LogOut } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

export default function AuthButton() {
  const { user, loading, signInWithGoogle, signOut } = useAuth();
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  if (loading) {
    return (
      <div className="flex h-9 w-9 items-center justify-center">
        <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
      </div>
    );
  }

  if (user) {
    const avatarUrl = user.user_metadata?.avatar_url;
    const name =
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0];

    return (
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 sm:flex">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt=""
              className="h-8 w-8 rounded-full border border-slate-700"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
              {name?.charAt(0)?.toUpperCase()}
            </div>
          )}
          <span className="max-w-[140px] truncate text-sm text-slate-300">
            {name}
          </span>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={signInWithGoogle}
      disabled={!supabaseConfigured}
      title={
        supabaseConfigured
          ? "Sign in with Google"
          : "Configure Supabase env vars to enable sign in"
      }
      className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-white transition hover:border-brand-500/50 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <LogIn className="h-3.5 w-3.5" />
      Sign in with Google
    </button>
  );
}
