"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Flag, FileText, Clock, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { cn } from "@/lib/utils";
import type { IssueReport, IssueType } from "@/types/issue";
import { ISSUE_TYPE_LABELS, ISSUE_STATUS_LABELS, ISSUE_STATUS_COLORS } from "@/types/issue";

interface IssueReportProps {
  bookingId: string;
  existingIssue?: IssueReport;
  onSubmit?: (data: {
    issueType: IssueType;
    title: string;
    description: string;
    proposedDeductionPkr?: number;
    evidence: { url: string; caption: string }[];
  }) => void;
  isLoading?: boolean;
}

/**
 * Issue report form — either borrower or lender can report a problem with a
 * booking. Proposed deposit deductions require evidence and review — never
 * automatic. Demo-labelled until Supabase backend is connected.
 */
export function IssueReport({
  bookingId,
  existingIssue,
  onSubmit,
  isLoading = false,
}: IssueReportProps) {
  const router = useRouter();
  const [issueType, setIssueType] = useState<IssueType>(existingIssue?.issueType ?? "damage");
  const [title, setTitle] = useState(existingIssue?.title ?? "");
  const [description, setDescription] = useState(existingIssue?.description ?? "");
  const [proposedDeduction, setProposedDeduction] = useState(
    existingIssue?.proposedDeductionPkr?.toString() ?? "",
  );
  const [evidence, setEvidence] = useState<{ url: string; caption: string }[]>(
    existingIssue?.evidence.map((e) => ({ url: e.url, caption: e.caption })) ?? [],
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    const payload = {
      issueType: issueType as IssueType,
      title,
      description,
      proposedDeductionPkr: proposedDeduction ? Number(proposedDeduction) : undefined,
      evidence,
    };
    if (onSubmit) {
      onSubmit(payload);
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
      setError("You must be signed in to report an issue.");
      return;
    }

    setIsSubmitting(true);
    const { error: insertError } = await supabase.from("issues").insert({
      booking_id: bookingId,
      reported_by: user.id,
      issue_type: payload.issueType,
      title: payload.title || null,
      description: payload.description || null,
      evidence: payload.evidence,
      proposed_deduction_pkr: payload.proposedDeductionPkr ?? null,
      status: "open",
    });
    setIsSubmitting(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    setSuccess(true);
    router.refresh();
  };

  const isSubmitted = !!existingIssue;
  const statusLabel = existingIssue ? ISSUE_STATUS_LABELS[existingIssue.status] : null;
  const statusColor = existingIssue ? ISSUE_STATUS_COLORS[existingIssue.status] : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error ? (
        <div role="alert" className="rounded-[10px] border border-red-400/30 bg-red-400/10 px-4 py-3 text-[0.82rem] text-red-200">
          {error}
        </div>
      ) : null}
      {success ? (
        <div role="status" className="rounded-[10px] border border-clay/30 bg-clay/[0.10] px-4 py-3 text-[0.82rem] text-sand">
          Issue reported. It will be reviewed before any deposit decision.
        </div>
      ) : null}
      <div className="rounded-[16px] border border-border bg-surface p-6 sm:p-8 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="eyebrow text-clay-soft/80 flex items-center gap-1.5">
              <Flag className="size-4 text-gold-soft" aria-hidden="true" />
              Report an issue
            </p>
            <h2 className="font-display text-[1.35rem] leading-tight font-medium text-cream">
              {isSubmitted ? "Issue report" : "New issue report"}
            </h2>
          </div>
          {isSubmitted && statusLabel && (
            <span className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 border border-clay/20 bg-clay/[0.08] text-clay-soft/70 text-[0.72rem] font-bold",
              statusColor,
            )}>
              <span className="size-1.5 rounded-full bg-current opacity-60" aria-hidden="true" />
              {statusLabel}
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-[0.82rem] font-semibold text-clay-soft/90">Issue type</label>
            <select
              value={issueType}
              onChange={(e) => setIssueType(e.target.value as IssueType)}
              disabled={isSubmitted}
              className={cn(
                "field-control h-11 w-full rounded-[10px] border border-border bg-surface px-3.5 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:bg-surface/50 disabled:text-clay-soft/40",
                "border-gold/50 focus-visible:outline-gold",
              )}
            >
              {Object.entries(ISSUE_TYPE_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[0.82rem] font-semibold text-clay-soft/90">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief description of the problem"
              disabled={isSubmitted}
              className={cn(
                "field-control h-11 w-full rounded-[10px] border border-border bg-surface px-3.5 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:bg-surface/50 disabled:text-clay-soft/40",
                "border-gold/50 focus-visible:outline-gold",
              )}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[0.82rem] font-semibold text-clay-soft/90">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What happened? Include dates, what you observed, and any steps already taken…"
            className="min-h-[140px] w-full rounded-[10px] border border-border bg-surface px-3.5 py-3 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:bg-surface/50 disabled:text-clay-soft/40 disabled:cursor-not-allowed"
            disabled={isSubmitted}
          />
        </div>

        {/* Evidence */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="size-4 text-sand" aria-hidden="true" />
              <label className="text-[0.82rem] font-semibold text-clay-soft/90">Evidence (photos)</label>
            </div>
            {!isSubmitted && evidence.length < 5 && (
              <button
                type="button"
                onClick={() => {
                  setEvidence((prev) => [
                    ...prev,
                    { url: "/images/products/hammer.jpg", caption: "Sample evidence photo" },
                  ]);
                }}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-clay/20 bg-clay/[0.05] px-3 py-1.5 text-[0.78rem] font-medium text-sand transition-colors hover:bg-clay/[0.10]"
              >
                <ImageIcon className="size-3.5" aria-hidden="true" />
                Add evidence
              </button>
            )}
          </div>
          <p className="text-[0.76rem] text-clay-soft/70">
            Photos or screenshots that support your report. This helps the
            reviewer make a fair decision before any deposit deduction.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {evidence.map((item, index) => (
              <div key={index} className="relative aspect-[1] rounded-[10px] overflow-hidden border border-border bg-clay/[0.05]">
                <Image
                  src={item.url}
                  alt={item.caption}
                  className="size-full object-cover"
                  loading="lazy"
                  width={80}
                  height={80}
                />
                {!isSubmitted && (
                  <button
                    type="button"
                    onClick={() => setEvidence((prev) => prev.filter((_, i) => i !== index))}
                    aria-label={`Remove evidence ${index + 1}`}
                    className="absolute top-1 right-1 size-6 rounded-full bg-clay/[0.8] text-cream flex items-center justify-center hover:bg-clay transition-colors"
                  >
                    <span className="size-2.5" />
                  </button>
                )}
                <span className="absolute bottom-1 left-1 right-1 text-[0.68rem] text-cream/90 bg-black/[40] px-1.5 rounded-[4px]">
                  {item.caption}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Proposed deduction */}
        {!isSubmitted && (
          <div className="space-y-2">
            <label className="text-[0.82rem] font-semibold text-clay-soft/90 flex items-center gap-2">
              Proposed deposit deduction (optional)
              <span className="text-[0.72rem] font-normal text-clay-soft/60">
                Requires review — never automatic
              </span>
            </label>
            <div className="flex items-center gap-3">
              <span className="text-[0.88rem] text-clay-soft/60">Rs.</span>
              <input
                type="text"
                value={proposedDeduction}
                onChange={(e) => setProposedDeduction(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder="0"
                className="field-control h-11 w-[120px] rounded-[10px] border border-border bg-surface px-3.5 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              />
              <p className="text-[0.72rem] text-clay-soft/70">
                A deduction would require a reported issue, evidence and a
                recorded review before it is applied.
              </p>
            </div>
          </div>
        )}

        {/* Existing issue status */}
        {isSubmitted && existingIssue && (
          <div className="space-y-2">
            <label className="text-[0.82rem] font-semibold text-clay-soft/90">Review notes</label>
            <p className="text-[0.84rem] text-clay-soft/80">
              {existingIssue.reviewNotes || "No review notes yet."}
            </p>
            {existingIssue.resolution && (
              <p className="mt-2 text-[0.84rem] text-clay-soft/80">
                <span className="font-semibold text-sand">Resolution: </span>
                {existingIssue.resolution}
              </p>
            )}
          </div>
        )}

        {/* Submit */}
        {!isSubmitted && (
          <div className="pt-4 border-t border-border/30 flex gap-3">
            <button
              type="submit"
              disabled={isLoading || isSubmitting}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 rounded-[10px] bg-clay text-cream px-5 py-3 font-semibold hover:bg-cocoa transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-55 disabled:pointer-events-none",
              )}
            >
              <Clock className="size-4" aria-hidden="true" />
              {isSubmitting ? "Submitting…" : "Submit issue report"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
