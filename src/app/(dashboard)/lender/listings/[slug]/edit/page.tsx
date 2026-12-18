import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { EditListingForm } from "./form";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getListingBySlugDb } from "@/lib/data";

export const metadata = {
  title: "Edit Listing — BorrowBazar",
  description: "Edit your BorrowBazar rental listing.",
  alternates: { canonical: "/lender/listings/[slug]/edit" },
};

export default async function EditListingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = await getListingBySlugDb(slug);
  if (!listing) notFound();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Reveal className="mb-4">
          <SectionHeading
            eyebrow="Edit listing"
            title={<span className="section-title-underline">{listing.title}</span>}
            description="Make your changes below. Updates are saved to your Supabase database when configured."
          />
        </Reveal>

        <div className="max-w-2xl">
          <EditListingForm listing={listing} />
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-between">
          <Link
            href="/lender/listings"
            className={cn(
              buttonVariants({ variant: "outlineLight", size: "md" }),
              "flex items-center gap-2",
            )}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            Back to my listings
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}

