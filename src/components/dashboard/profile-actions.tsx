"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { cn } from "@/lib/utils";

export interface ProfileValues {
  displayName: string;
  email: string;
  city: string;
  area: string;
  bio: string;
}

interface ProfileActionsProps {
  profile: ProfileValues;
  isSample: boolean;
}

/** Real profile and password updates for a signed-in user. */
export function ProfileActions({ profile, isSample }: ProfileActionsProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"none" | "edit" | "password">("none");
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [city, setCity] = useState(profile.city);
  const [area, setArea] = useState(profile.area);
  const [bio, setBio] = useState(profile.bio);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (isSample) {
    return (
      <div className="mt-8 flex flex-col gap-3">
        <Link
          href="/login?redirectTo=/lender/profile"
          className={cn(buttonVariants({ variant: "outlineLight", size: "md" }), "text-center")}
        >
          Sign in to edit your profile
        </Link>
      </div>
    );
  }

  const supabase = createSupabaseBrowserClient();

  const saveProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    if (!supabase) {
      setError("Supabase is not configured. Add your keys to .env.local and restart the dev server.");
      return;
    }
    setBusy(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setBusy(false);
      setError("Your session expired. Sign in again to continue.");
      return;
    }
    const { error: updateError } = await supabase
      .from("profiles")
      .update({ display_name: displayName, city, area, bio })
      .eq("id", user.id);
    setBusy(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setSuccess("Profile saved.");
    setMode("none");
    router.refresh();
  };

  const changePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }
    if (!supabase) {
      setError("Supabase is not configured. Add your keys to .env.local and restart the dev server.");
      return;
    }
    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setPassword("");
    setConfirmPassword("");
    setSuccess("Password updated.");
    setMode("none");
  };

  return (
    <div className="mt-8 space-y-4">
      {!isSupabaseConfigured() ? (
        <p role="alert" className="rounded-[10px] border border-red-400/30 bg-red-400/10 px-4 py-3 text-[0.82rem] text-red-200">
          Supabase is not configured. Add your keys to .env.local and restart the dev server.
        </p>
      ) : null}
      {error ? (
        <div role="alert" className="rounded-[10px] border border-red-400/30 bg-red-400/10 px-4 py-3 text-[0.82rem] text-red-200">
          {error}
        </div>
      ) : null}
      {success ? (
        <div role="status" className="rounded-[10px] border border-clay/30 bg-clay/[0.10] px-4 py-3 text-[0.82rem] text-sand">
          {success}
        </div>
      ) : null}

      {mode === "none" ? (
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => { setError(null); setSuccess(null); setMode("edit"); }}
            className={buttonVariants({ variant: "outlineLight", size: "md" })}
          >
            Edit profile
          </button>
          <button
            type="button"
            onClick={() => { setError(null); setSuccess(null); setMode("password"); }}
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            Change password
          </button>
        </div>
      ) : null}

      {mode === "edit" ? (
        <form onSubmit={saveProfile} className="space-y-3 rounded-[12px] border border-border/40 bg-surface/40 p-4">
          <h3 className="font-display text-[1.1rem] font-medium text-cream">Edit profile</h3>
          <div>
            <label htmlFor="profile-name" className="block text-[0.8rem] font-semibold text-sand mb-1">Display name</label>
            <input id="profile-name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required className="field-control h-10" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="profile-city" className="block text-[0.8rem] font-semibold text-sand mb-1">City</label>
              <select id="profile-city" value={city} onChange={(e) => setCity(e.target.value)} className="field-control h-10">
                <option value="Islamabad">Islamabad</option>
                <option value="Rawalpindi">Rawalpindi</option>
              </select>
            </div>
            <div>
              <label htmlFor="profile-area" className="block text-[0.8rem] font-semibold text-sand mb-1">Area</label>
              <input id="profile-area" value={area} onChange={(e) => setArea(e.target.value)} className="field-control h-10" />
            </div>
          </div>
          <div>
            <label htmlFor="profile-bio" className="block text-[0.8rem] font-semibold text-sand mb-1">Bio</label>
            <textarea id="profile-bio" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className="field-control" />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={busy} className={cn(buttonVariants({ variant: "primary", size: "sm" }), "disabled:opacity-60")}>
              {busy ? "Saving…" : "Save profile"}
            </button>
            <button type="button" onClick={() => setMode("none")} className={buttonVariants({ variant: "outlineLight", size: "sm" })}>
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      {mode === "password" ? (
        <form onSubmit={changePassword} className="space-y-3 rounded-[12px] border border-border/40 bg-surface/40 p-4">
          <h3 className="font-display text-[1.1rem] font-medium text-cream">Change password</h3>
          <div>
            <label htmlFor="new-password" className="block text-[0.8rem] font-semibold text-sand mb-1">New password</label>
            <input id="new-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required autoComplete="new-password" className="field-control h-10" />
          </div>
          <div>
            <label htmlFor="confirm-password" className="block text-[0.8rem] font-semibold text-sand mb-1">Confirm new password</label>
            <input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} minLength={8} required autoComplete="new-password" className="field-control h-10" />
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={busy} className={cn(buttonVariants({ variant: "primary", size: "sm" }), "disabled:opacity-60")}>
              {busy ? "Updating…" : "Update password"}
            </button>
            <button type="button" onClick={() => setMode("none")} className={buttonVariants({ variant: "outlineLight", size: "sm" })}>
              Cancel
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
