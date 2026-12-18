"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  List,
  Flag,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SignOutButton } from "@/components/auth/sign-out-button";
import type { AdminTab } from "@/types/admin";

const NAV_ITEMS: { key: AdminTab; label: string; icon: React.ElementType; href: string }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard, href: "/admin" },
  { key: "users", label: "Users", icon: Users, href: "/admin/users" },
  { key: "listings", label: "Listings", icon: List, href: "/admin/listings" },
  { key: "issues", label: "Issues", icon: Flag, href: "/admin/issues" },
];

export function AdminLayout({ children, tab }: { children: React.ReactNode; tab: AdminTab }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-dvh overflow-hidden bg-forest text-cream">
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border/20 bg-forest-soft/[0.35]",
          "transition-[transform,width] duration-300 ease-in-out lg:static lg:z-auto lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          collapsed ? "lg:w-20" : "lg:w-64",
        )}
      >
        <div
          className={cn(
            "flex items-center gap-2.5 border-b border-border/20 px-5 py-5",
            collapsed && "lg:justify-center lg:px-3",
          )}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-clay font-bold text-cream">
            B
          </span>
          {!collapsed && (
            <span className="font-display text-[1.15rem] leading-tight font-medium">
              BorrowBazar
            </span>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="ml-auto inline-flex size-8 items-center justify-center rounded-md text-sand hover:bg-forest-soft/[0.10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = tab === item.key;
            const Icon = item.icon;
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? "page" : undefined}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-[12px] px-4 py-3 text-sm font-medium transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                  isActive
                    ? "bg-clay text-cream shadow-card"
                    : "text-clay-soft/70 hover:bg-clay/[0.08] hover:text-clay-soft",
                  collapsed && "lg:justify-center lg:px-0",
                )}
              >
                <Icon
                  className={cn(
                    "size-5 shrink-0",
                    isActive ? "text-cream" : "text-clay-soft/50",
                  )}
                  aria-hidden="true"
                />
                <span className={cn(collapsed && "lg:sr-only")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className={cn("border-t border-border/20 p-4", collapsed && "lg:px-3")}>
          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
            title={collapsed ? "Expand navigation" : "Collapse navigation"}
            className={cn(
              "hidden w-full items-center gap-2.5 rounded-[12px] px-4 py-3 text-clay-soft/70 transition-colors hover:text-clay-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:flex",
              collapsed && "lg:justify-center lg:px-0",
            )}
          >
            {collapsed ? (
              <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
            )}
            {!collapsed && <span>Collapse</span>}
          </button>
          <SignOutButton
            compact={collapsed}
            className={cn("mt-3 w-full", collapsed && "lg:justify-center lg:px-0")}
          />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-border/20 px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border/30 text-sand transition-colors hover:bg-forest-soft/[0.10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
          <span className="font-display text-[1.1rem] font-semibold text-cream">
            BorrowBazar Admin
          </span>
          <Link
            href="/"
            className="text-[0.8rem] font-medium text-clay-soft underline decoration-clay/60 underline-offset-4 hover:text-cream"
          >
            View site
          </Link>
        </header>
        <main className="min-w-0 flex-1 overflow-y-auto bg-forest p-6 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
