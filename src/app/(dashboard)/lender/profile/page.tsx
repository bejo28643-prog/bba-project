import { MapPin, Mail, Phone, User } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ProfileActions, type ProfileValues } from "@/components/dashboard/profile-actions";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getCurrentUser } from "@/lib/data";

interface ProfileView extends ProfileValues {
  memberSince: string;
  listingsCount: number;
}

/** Clearly labelled fallback until a real profile row exists. */
const demoProfile: ProfileView = {
  displayName: "Sana Khalid",
  email: "sana.khalid@example.com",
  city: "Islamabad",
  area: "G-11",
  bio: "Sample lender profile. Shares family tools and gathering items from G-11, Islamabad.",
  memberSince: "November 2026",
  listingsCount: 4,
};

export const metadata = {
  title: "Profile — BorrowBazar",
  description: "Your BorrowBazar profile settings.",
  alternates: { canonical: "/lender/profile" },
};

async function getProfile(): Promise<{ profile: ProfileView; live: boolean }> {
  const admin = createSupabaseAdminClient();
  const user = await getCurrentUser();
  if (!admin || !user) return { profile: demoProfile, live: false };

  const { data: profile } = await admin
    .from("profiles")
    .select("display_name, email, city, area, bio, created_at")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile) return { profile: demoProfile, live: false };

  const { count } = await admin
    .from("listings")
    .select("id", { count: "exact", head: true })
    .eq("owner_id", user.id);

  return {
    live: true,
    profile: {
      displayName: profile.display_name || "Unnamed user",
      email: profile.email || user.email || "",
      city: (profile.city === "Rawalpindi" ? "Rawalpindi" : "Islamabad") as ProfileView["city"],
      area: profile.area || "",
      bio: profile.bio || "",
      memberSince: String(profile.created_at ?? "").slice(0, 7) || "Recent",
      listingsCount: count ?? 0,
    },
  };
}

export default async function ProfilePage() {
  const { profile, live } = await getProfile();

  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Profile"
            title={<span className="section-title-underline">Account settings</span>}
            description={live ? "Manage your saved profile details and password." : "Sample profile shown. Sign in after applying the schema to edit real account details."}
          />
        </Reveal>

        <div className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
          <div className="border-b border-border px-6 py-5">
            <h2 className="font-display text-[1.5rem] leading-tight font-medium text-cream">
              Profile
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_300px] lg:gap-8 p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex flex-col items-center text-center">
                <div className="size-20 rounded-full border border-border/30 bg-clay/[0.10] flex items-center justify-center mb-4 text-clay-soft">
                  <User className="size-10" aria-hidden="true" />
                </div>
                <p className="font-display text-[1.35rem] leading-tight font-medium text-cream">
                  {profile.displayName}
                </p>
                <p className="mt-1 text-[0.88rem] text-clay-soft/80">{profile.email}</p>
              </div>

              <div className="space-y-4">
                <DetailRow icon={<MapPin className="size-5" aria-hidden="true" />} label="Location" value={`${profile.area}, ${profile.city}`} />
                <DetailRow icon={<Mail className="size-5" aria-hidden="true" />} label="Email" value={profile.email} />
                <DetailRow icon={<Phone className="size-5" aria-hidden="true" />} label="Phone" value="Not provided" />
                <DetailRow label="Member since" value={profile.memberSince} />
                <DetailRow label="Listings" value={String(profile.listingsCount)} />
              </div>

              <ProfileActions
                profile={{
                  displayName: profile.displayName,
                  email: profile.email,
                  city: profile.city,
                  area: profile.area,
                  bio: profile.bio,
                }}
                isSample={!live}
              />
            </div>

            <aside className="space-y-5">
              <div className="rounded-[14px] border border-border bg-surface p-5 shadow-card">
                <h3 className="text-[0.9rem] font-bold text-clay-soft/90 mb-4">Bio</h3>
                <p className="text-[0.9rem] leading-relaxed text-clay-soft/85">
                  {profile.bio || "No bio added yet."}
                </p>
              </div>

              <div className="rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
                <span className="font-semibold text-sand">Data notice: </span>
                {live
                  ? "Profile changes and password updates are saved through Supabase Auth and the profiles table."
                  : "This is a sample profile. Sign in with a real account after applying the schema to edit it."}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-border/40 last:border-0">
      {icon && <span className="shrink-0 text-clay-soft/60">{icon}</span>}
      <p className="text-[0.82rem] text-clay-soft/70 font-medium">{label}</p>
      <p className="ml-auto text-[0.82rem] text-cream">{value}</p>
    </div>
  );
}
