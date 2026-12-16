"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/branding/logo";
import { buttonVariants } from "@/components/ui/button";
import { mainNav, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={open}
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border/30 text-sand transition-colors hover:bg-forest-soft/[0.10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site navigation"
        className="bb-drawer inset-0 h-dvh w-screen"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="bb-drawer-panel fixed inset-y-0 right-0 flex h-dvh w-[min(23rem,90vw)] flex-col bg-surface shadow-2xl">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <Logo onNavigate={close} />
            <button
              type="button"
              onClick={close}
              aria-label="Close navigation menu"
              className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border/30 text-sand transition-colors hover:bg-forest-soft/[0.10]"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="divide-y divide-border">
              {mainNav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 font-display text-[1.35rem] font-medium tracking-[-0.01em] transition-colors",
                        active ? "text-clay" : "text-cream hover:text-clay",
                      )}
                    >
                      {item.label}
                      <ArrowRight className="size-4 text-clay" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/safety"
                  onClick={close}
                  className="flex items-center justify-between py-4 font-display text-[1.35rem] font-medium text-cream transition-colors hover:text-clay"
                >
                  Trust &amp; Safety
                  <ArrowRight className="size-4 text-clay" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/post-request"
                  onClick={close}
                  className="flex items-center justify-between py-4 font-display text-[1.35rem] font-medium text-cream transition-colors hover:text-clay"
                >
                  Post a Request
                  <ArrowRight className="size-4 text-clay" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          <div className="space-y-3 border-t border-border px-5 pb-7 pt-5">
            <Link
              href="/login"
              onClick={close}
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full")}
            >
              Sign in
            </Link>
            <Link
              href="/register"
              onClick={close}
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}
            >
              Get started
              <ArrowRight aria-hidden="true" />
            </Link>
            <p className="pt-1 text-center text-[0.72rem] leading-relaxed text-clay-soft">
              Prototype preview · {siteConfig.serviceAreaLabel}
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
