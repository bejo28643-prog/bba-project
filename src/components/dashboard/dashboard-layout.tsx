"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Menu,
  PackagePlus,
  Settings,
  ShieldAlert,
  TrendingUp,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SignOutButton } from "@/components/auth/sign-out-button";
import type { DashboardNavItem } from "@/types/dashboard";

export const dashboardNav: DashboardNavItem[] = [
  { href: "/lender", label: "Overview", icon: "layout-dashboard" },
  { href: "/lender/listings", label: "My Listings", icon: "package-plus" },
  { href: "/lender/earnings", label: "Earnings", icon: "trending-up" },
  { href: "/lender/bookings", label: "Bookings", icon: "shield-alert" },
  { href: "/lender/profile", label: "Profile", icon: "settings" },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string) =>
    href === "/lender" ? pathname === href : pathname.startsWith(href);

  return (
    <div className="flex h-dvh overflow-hidden bg-forest text-cream">
      {/* Mobile backdrop */}
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      ) : null}

      {/* Sidebar: drawer on mobile, static column on desktop */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border/30 bg-forest-soft/[0.25]",
          "transition-[transform,width] duration-300 ease-in-out lg:static lg:z-auto lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          collapsed ? "lg:w-20" : "lg:w-64",
        )}
      >
        <div
          className={cn(
            "flex items-center border-b border-border/30 px-4 py-4",
            collapsed ? "lg:justify-center" : "justify-between",
          )}
        >
          <Link
            href="/"
            aria-label="BorrowBazar home"
            onClick={() => setMobileOpen(false)}
            className="flex items-center overflow-hidden"
          >
            <span className="font-display text-[1.25rem] font-bold whitespace-nowrap text-cream">
              {collapsed ? "B" : "BorrowBazar"}
            </span>
          </Link>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
              className="inline-flex size-9 items-center justify-center rounded-md text-sand transition-colors hover:bg-forest-soft/[0.10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((value) => !value)}
              aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
              title={collapsed ? "Expand navigation" : "Collapse navigation"}
              className="hidden size-9 items-center justify-center rounded-md border border-border/30 text-sand transition-colors hover:bg-forest-soft/[0.10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:inline-flex"
            >
              {collapsed ? (
                <ChevronRight className="size-4" aria-hidden="true" />
              ) : (
                <ChevronLeft className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <nav
          className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
          aria-label="Dashboard navigation"
        >
          {dashboardNav.map((item) => {
            const Icon = getIcon(item.icon);
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                  active
                    ? "bg-clay text-cream"
                    : "text-clay-soft hover:bg-forest-soft/[0.10] hover:text-cream",
                  collapsed && "lg:justify-center lg:px-0",
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span className={cn(collapsed && "lg:sr-only")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div
          className={cn(
            "border-t border-border/30 p-4",
            collapsed && "lg:px-3",
          )}
        >
          <SignOutButton
            compact={collapsed}
            className={cn(collapsed && "lg:justify-center lg:px-0")}
          />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-border/30 px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border/30 text-sand transition-colors hover:bg-forest-soft/[0.10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
          <span className="font-display text-[1.1rem] font-semibold text-cream">
            BorrowBazar
          </span>
          <Link
            href="/"
            className="text-[0.8rem] font-medium text-clay-soft underline decoration-clay/60 underline-offset-4 hover:text-cream"
          >
            View site
          </Link>
        </header>
        <main className="min-w-0 flex-1 overflow-y-auto bg-forest p-6 sm:p-8 lg:p-12">
          {children}
        </main>
      </div>
    </div>
  );
}

function getIcon(name: string) {
  const icons: Record<string, typeof LayoutDashboard> = {
    "layout-dashboard": LayoutDashboard,
    "package-plus": PackagePlus,
    "trending-up": TrendingUp,
    "shield-alert": ShieldAlert,
    settings: Settings,
  };
  return icons[name] || LayoutDashboard;
}
