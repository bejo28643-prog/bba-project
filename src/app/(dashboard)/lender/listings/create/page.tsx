import Link from "next/link";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { CreateListingForm } from "./form";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "List a New Item â€” BorrowBazar",
  description: "Create a new rental listing on BorrowBazar. Capstone-II prototype preview.",
  alternates: { canonical: "/lender/listings/create" },
};

export default function CreateListingPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Create listing"
            title={<span className="section-title-underline">List your item</span>}
            description="Fill in the details below. Your listing will appear as a sample until a live backend is connected."
          />
        </Reveal>

        <div className="max-w-2xl">
          <CreateListingForm />
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-[14px] border border-border/30 bg-surface/30 p-5 text-[0.82rem] leading-relaxed text-clay-soft/85">
          <Plus className="size-5 text-gold-soft" aria-hidden="true" />
          <span>
            <span className="font-semibold text-sand">Preview mode: </span>
            Publishing is not connected to a backend yet. Submit the form to see
            how the listing creation flow works â€” nothing is saved live.
          </span>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-end">
          <Link
            href="/lender/listings"
            className={cn(buttonVariants({ variant: "outlineLight", size: "md" }))}
          >
            Back to my listings
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}

