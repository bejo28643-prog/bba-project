import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageEntrance } from "@/components/ui/reveal";
import { Logo } from "@/components/branding/logo";
import { NavLinks } from "@/components/layout/nav-links";
import { MobileNav } from "@/components/layout/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      <PageEntrance className="">
        <div className="border-b border-border bg-forest/90 backdrop-blur-md">
          <div className="shell flex h-[64px] items-center justify-between gap-4">
            <Logo />

            <nav aria-label="Primary" className="hidden lg:block">
              <NavLinks />
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <Link href="/login" className={cn(buttonVariants({ variant: "ghost", size: "md" }))}>
                Sign in
              </Link>
              <Link href="/register" className={cn(buttonVariants({ variant: "primary", size: "md" }))}>
                Get started
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/login"
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden sm:inline-flex")}
              >
                Sign in
              </Link>
              <MobileNav />
            </div>
          </div>
        </div>
      </PageEntrance>
    </header>
  );
}
