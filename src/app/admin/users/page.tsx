import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { AdminLayout } from "@/components/admin/admin-layout";
import { AdminActionButton } from "@/components/admin/admin-action-button";
import { requireAdmin } from "@/lib/auth/admin";
import { ADMIN_USERS, type AdminUser } from "@/types/admin";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<{ title: string; description: string }> {
  return {
    title: "Admin Users — BorrowBazar",
    description: "User management with admin role enforcement.",
  };
}

async function getUsers(): Promise<{ rows: AdminUser[]; live: boolean }> {
  const ctx = await requireAdmin();
  if (!ctx.ok) return { rows: ADMIN_USERS, live: false };

  const { data, error } = await ctx.admin
    .from("profiles")
    .select("id, display_name, email, role, status, created_at")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return { rows: ADMIN_USERS, live: false };

  return {
    live: true,
    rows: data.map((row) => ({
      id: row.id,
      name: row.display_name || "Unnamed user",
      email: row.email || "",
      role: (row.role === "admin" ? "admin" : "member") as AdminUser["role"],
      status: row.status === "suspended" ? "suspended" : "active",
      joinedAt: String(row.created_at ?? "").slice(0, 10),
      listingsCount: 0,
    })),
  };
}

export default async function AdminUsersPage() {
  const { rows, live } = await getUsers();

  return (
    <AdminLayout tab="users">
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Admin"
            title={<span className="section-title-underline">Users</span>}
            description={live ? "Manage live platform users." : "Sample rows are shown. Live data requires an admin account and the applied schema."}
          />
        </Reveal>

        <div className="rounded-[16px] border border-border bg-surface shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[840px] text-left">
              <thead>
                <tr className="border-b border-border bg-surface/50 text-[0.75rem] font-bold tracking-[0.1em] uppercase text-clay-soft">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Joined</th>
                  <th className="px-6 py-4">Listings</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((user) => (
                  <tr key={user.id} className="hover:bg-surface-soft transition-colors">
                    <td className="px-6 py-4 font-medium text-cream">{user.name}</td>
                    <td className="px-6 py-4 text-[0.84rem] text-clay-soft/80">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold",
                        user.role === "admin" ? "bg-clay text-cream border border-clay/20" : "bg-clay/[0.08] text-sand border border-clay/20",
                      )}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold",
                        user.status === "active" ? "text-clay-soft/70 bg-clay/[0.08] border border-clay/20" : "text-clay-soft/40 bg-clay/[0.04] border border-clay/20",
                      )}>
                        <span className="size-1.5 rounded-full bg-current opacity-60" aria-hidden="true" />
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[0.84rem] text-clay-soft/80">{user.joinedAt}</td>
                    <td className="px-6 py-4 text-[0.84rem] text-clay-soft/80">{user.listingsCount}</td>
                    <td className="px-6 py-4 text-right">
                      <AdminActionButton
                        recordId={live ? user.id : null}
                        endpoint={`/api/admin/users/${user.id}`}
                        payload={{ action: user.status === "suspended" ? "activate" : "suspend" }}
                        label={user.status === "suspended" ? "Activate" : "Suspend"}
                        busyLabel="Updating…"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <span className="font-semibold text-sand">Data notice: </span>
          {live
            ? "Actions require an admin profile and are recorded in the audit log."
            : "Sample rows are not actionable. Sign in with an admin profile after applying the schema to manage real users."}
        </div>
      </div>
    </AdminLayout>
  );
}
