"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ListingForm, type ListingFormValues } from "@/components/dashboard/listing-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function CreateListingForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const onSubmit = async (values: ListingFormValues) => {
    setError(null);
    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured. Add your keys to .env.local and restart the dev server.");
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setSaving(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setSaving(false);
      setError("You must be signed in to create a listing.");
      router.push("/login");
      return;
    }

    await supabase.from("profiles").upsert({
      id: user.id,
      email: user.email,
      display_name:
        (user.user_metadata?.display_name as string) ||
        (user.user_metadata?.full_name as string) ||
        "Owner",
    }, { onConflict: "id" });

    const slug = `${slugify(values.title)}-${Date.now().toString().slice(-5)}`;
    const rules = values.rentalRules
      ? values.rentalRules.split("\n").map((s: string) => s.trim()).filter(Boolean)
      : [];

    const { error: insertError } = await supabase.from("listings").insert({
      slug,
      title: values.title,
      category_slug: values.categorySlug,
      brand: values.brand || null,
      description: values.description,
      condition: values.condition,
      condition_notes: values.conditionNotes || null,
      existing_damage: values.existingDamage || null,
      rental_rules: rules,
      return_expectations: values.returnExpectations || null,
      retail_value_pkr: values.retailValuePkr ? Number(values.retailValuePkr) : null,
      daily_rate_pkr: Number(values.dailyRatePkr),
      deposit_pkr: Number(values.depositPkr || 0),
      delivery_available: values.deliveryAvailable,
      delivery_fee_pkr: Number(values.deliveryFeePkr || 0),
      return_fee_pkr: Number(values.returnFeePkr || 0),
      pickup_note: values.pickupNote || null,
      city: values.city,
      area: values.area,
      min_rental_days: Number(values.minRentalDays || 1),
      max_rental_days: Number(values.maxRentalDays || 14),
      status: values.status ?? "published",
      owner_id: user.id,
      image_url: null,
    });

    setSaving(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    router.push("/lender/listings");
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-[10px] border border-red-400/30 bg-red-400/10 px-4 py-3 text-[0.82rem] leading-relaxed text-red-200">
          {error}
        </div>
      ) : null}
      {saving ? <p className="text-[0.82rem] text-clay-soft">Saving listing...</p> : null}
      <ListingForm onSubmit={onSubmit} />

      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-end">
        <Link
          href="/lender/listings"
          className={cn(
            buttonVariants({ variant: "outlineLight", size: "md" }),
            "w-full sm:w-auto text-center",
          )}
        >
          Cancel
        </Link>
      </div>
    </div>
  );
}

