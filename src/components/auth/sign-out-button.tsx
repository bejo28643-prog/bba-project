"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut } from "lucide-react";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { cn } from "@/lib/utils";

export function SignOutButton({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    if (supabase && isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={loading}
      aria-label="Sign out"
      title="Sign out"
      className={cn(
        "flex items-center rounded-md px-3 py-2.5 text-sm font-medium text-clay-soft transition-colors",
        compact ? "justify-center gap-0" : "gap-3",
        "hover:text-cream hover:bg-forest-soft/[0.10]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        "disabled:opacity-60",
        className,
      )}
    >
      <LogOut className="size-4 shrink-0" aria-hidden="true" />
      {!compact && <span>{loading ? "Signing out..." : "Sign out"}</span>}
    </button>
  );
}
