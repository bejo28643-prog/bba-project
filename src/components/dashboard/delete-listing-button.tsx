"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";

export function DeleteListingButton({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;

    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured.");
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    setLoading(true);
    setError(null);
    const { error: deleteError } = await supabase
      .from("listings")
      .delete()
      .eq("slug", slug);
    setLoading(false);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    router.refresh();
  }

  return (
    <span className="inline-flex flex-col items-end">
      <button
        type="button"
        onClick={handleDelete}
        disabled={loading}
        aria-label={`Delete ${title}`}
        title={error ?? `Delete ${title}`}
        className="inline-flex items-center gap-1 rounded-[8px] border border-border/30 px-3 py-1.5 text-[0.78rem] font-medium text-clay-soft transition-colors hover:bg-clay/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-60"
      >
        <Trash2 className="size-3.5" aria-hidden="true" />
        {loading ? "Deleting..." : "Delete"}
      </button>
      {error ? <span className="mt-1 text-[0.7rem] text-red-300">{error}</span> : null}
    </span>
  );
}
