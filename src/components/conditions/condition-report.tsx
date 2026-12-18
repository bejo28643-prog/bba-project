"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Camera, FileCheck } from "lucide-react";
import Image from "next/image";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { ConditionRecord, ConditionStage } from "@/types/condition";
import { CONDITION_STAGE_LABELS, CONDITION_STAGE_COLORS } from "@/types/condition";

const CONDITION_OPTIONS: ("like-new" | "good" | "fair" | "damaged")[] = [
  "like-new",
  "good",
  "fair",
  "damaged",
];

interface ConditionReportProps {
  bookingId: string;
  stage: ConditionStage;
  existingRecord?: ConditionRecord;
  onSubmit?: (data: {
    conditionNotes: string;
    existingDamage?: string;
    overallCondition: string;
    photos: { url: string; caption: string }[];
  }) => void;
  isLoading?: boolean;
}

/**
 * Condition report form — captures item condition at dispatch, receipt or
 * return stage. Photos and notes create a shared record between lender and
 * borrower. Demo-labelled until Supabase backend is connected.
 */
export function ConditionReport({
  bookingId,
  stage,
  existingRecord,
  onSubmit,
  isLoading = false,
}: ConditionReportProps) {
  const router = useRouter();
  const [conditionNotes, setConditionNotes] = useState(existingRecord?.conditionNotes ?? "");
  const [existingDamage, setExistingDamage] = useState(existingRecord?.existingDamage ?? "");
  const [overallCondition, setOverallCondition] = useState<"like-new" | "good" | "fair" | "damaged">(existingRecord?.overallCondition ?? "good");
  const [photos, setPhotos] = useState<{ url: string; caption: string }[]>(
    existingRecord?.photos.map((p) => ({ url: p.url, caption: p.caption })) ?? [],
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (onSubmit) {
      onSubmit({
        conditionNotes,
        existingDamage: existingDamage || undefined,
        overallCondition,
        photos,
      });
      setSuccess(true);
      return;
    }
    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured. Add your keys to .env.local and restart the dev server.");
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be signed in to record a condition report.");
      return;
    }

    setIsSubmitting(true);
    const { error: insertError } = await supabase.from("condition_reports").insert({
      booking_id: bookingId,
      stage,
      recorded_by: user.id,
      condition_notes: conditionNotes || null,
      existing_damage: existingDamage || null,
      overall_condition: overallCondition,
      photos,
    });
    setIsSubmitting(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    setSuccess(true);
    router.refresh();
  };

  const addPhoto = (url: string, caption: string) => {
    setPhotos((prev) => [...prev, { url, caption }]);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const stageLabel = CONDITION_STAGE_LABELS[stage];
  const stageColor = CONDITION_STAGE_COLORS[stage];
  const isSubmitted = !!existingRecord;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error ? (
        <div role="alert" className="rounded-[10px] border border-red-400/30 bg-red-400/10 px-4 py-3 text-[0.82rem] text-red-200">
          {error}
        </div>
      ) : null}
      {success ? (
        <div role="status" className="rounded-[10px] border border-clay/30 bg-clay/[0.10] px-4 py-3 text-[0.82rem] text-sand">
          Condition report saved.
        </div>
      ) : null}
      <div className="rounded-[16px] border border-border bg-surface p-6 sm:p-8 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="eyebrow text-clay-soft/80 flex items-center gap-1.5">
              <span className={cn("inline-flex size-6 items-center justify-center rounded-full", stageColor, "bg-clay/[0.10]")}>
                <span className="size-2.5" />
              </span>
              {stageLabel}
            </p>
            <h2 className="font-display text-[1.35rem] leading-tight font-medium text-cream">
              {isSubmitted ? "Condition record" : "Record condition"}
            </h2>
          </div>
          {isSubmitted && (
            <span className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 border border-clay/20 bg-clay/[0.08] text-clay-soft/70 text-[0.72rem] font-bold",
            )}>
              <span className="size-1.5 rounded-full bg-current opacity-60" aria-hidden="true" />
              Recorded {formatShortDate(existingRecord!.recordedAt.slice(0, 10))}
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-[0.82rem] font-semibold text-clay-soft/90">Overall condition</label>
            <div className="flex gap-3">
              {CONDITION_OPTIONS.map((cond) => (
                <label key={cond} className={cn("flex items-center gap-2 cursor-pointer", overallCondition === cond ? "ring-2 ring-gold ring-offset-2 ring-offset-forest" : "")}>
                  <input
                    type="radio"
                    name="overallCondition"
                    value={cond}
                    checked={overallCondition === cond}
                    onChange={() => setOverallCondition(cond)}
                    className="size-4 shrink-0 accent-[#B08A5B] rounded border-clay/40 bg-surface"
                    aria-label={cond}
                  />
                  <span className="text-[0.8rem] text-clay-soft/90">{cond.charAt(0).toUpperCase() + cond.slice(1)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[0.82rem] font-semibold text-clay-soft/90">Condition notes</label>
            <textarea
              value={conditionNotes}
              onChange={(e) => setConditionNotes(e.target.value)}
              placeholder="Describe the item's condition — wear, scratches, quirks…"
              className="min-h-[120px] w-full rounded-[10px] border border-border bg-surface px-3.5 py-3 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:bg-surface/50 disabled:text-clay-soft/40 disabled:cursor-not-allowed"
              disabled={isSubmitted}
            />
            {isSubmitted && (
              <p className="text-[0.72rem] text-clay-soft/70 italic">
                Recorded notes from {existingRecord?.recordedByName}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[0.82rem] font-semibold text-clay-soft/90">Existing damage or limitations</label>
          <textarea
            value={existingDamage}
            onChange={(e) => setExistingDamage(e.target.value)}
            placeholder="Note any pre-existing damage or quirks a borrower should know about…"
            className="min-h-[100px] w-full rounded-[10px] border border-border bg-surface px-3.5 py-3 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:bg-surface/50 disabled:text-clay-soft/40 disabled:cursor-not-allowed"
            disabled={isSubmitted}
          />
          {isSubmitted && existingRecord?.existingDamage && (
            <p className="mt-1 text-[0.72rem] text-clay-soft/70 italic">
              {existingRecord.existingDamage}
            </p>
          )}
        </div>

        {/* Photos */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="size-4 text-sand" aria-hidden="true" />
              <label className="text-[0.82rem] font-semibold text-clay-soft/90">Photos</label>
            </div>
            {!isSubmitted && photos.length < 5 && (
              <button
                type="button"
                onClick={() => {
                  addPhoto("/images/products/cordless-drill.jpg", "Sample condition photo");
                }}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-clay/20 bg-clay/[0.05] px-3 py-1.5 text-[0.78rem] font-medium text-sand transition-colors hover:bg-clay/[0.10]"
              >
                <span className="size-3.5" />
                Add photo
              </button>
            )}
          </div>
          <p className="text-[0.76rem] text-clay-soft/70">
            Add clear photos of the item at this stage. Sample images are used
            until real uploads are connected.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {photos.map((photo, index) => (
              <div key={index} className="relative aspect-[1] rounded-[10px] overflow-hidden border border-border bg-clay/[0.05]">
                <Image src={photo.url} alt={photo.caption} className="size-full object-cover" loading="lazy" width={80} height={80} />
                {!isSubmitted && (
                  <button
                    type="button"
                    onClick={() => removePhoto(index)}
                    aria-label={`Remove photo ${index + 1}`}
                    className="absolute top-1 right-1 size-6 rounded-full bg-clay/[0.8] text-cream flex items-center justify-center hover:bg-clay transition-colors"
                  >
                    <span className="size-2.5" />
                  </button>
                )}
                <span className="absolute bottom-1 left-1 right-1 text-[0.68rem] text-cream/90 bg-black/[40] px-1.5 rounded-[4px]">
                  {photo.caption}
                </span>
              </div>
            ))}
            {photos.length === 0 && (
              <div className="aspect-[1] rounded-[10px] border border-dashed border-border/50 flex flex-col items-center justify-center text-clay-soft/60">
                <span className="size-8" />
                <p className="mt-2 text-[0.75rem]">No photos yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Submit */}
        {!isSubmitted && (
          <div className="pt-4 border-t border-border/30 flex gap-3">
            <button
              type="submit"
              disabled={isLoading || isSubmitting}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 rounded-[10px] bg-clay text-cream px-5 py-3 font-semibold hover:bg-cocoa transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-55 disabled:pointer-events-none",
                isLoading && "opacity-70",
              )}
            >
              <FileCheck className="size-4" aria-hidden="true" />
              {isSubmitting ? "Saving…" : "Save condition record"}
            </button>
          </div>
        )}
      </div>

      {/* Previous records */}
      {existingRecord && (
        <div className="rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <p className="font-semibold text-sand mb-2">Previous {stageLabel} record</p>
          <p className="text-clay-soft/80">{existingRecord.conditionNotes}</p>
          {existingRecord.photos.length > 0 && (
            <div className="mt-3 flex gap-2">
              {existingRecord.photos.map((photo) => (
                <Image key={photo.id} src={photo.url} alt={photo.caption} width={48} height={48} className="size-12 rounded-[8px] object-cover opacity-60" />
              ))}
            </div>
          )}
        </div>
      )}
    </form>
  );
}
