import { CalendarDays } from "lucide-react";
import { PostRequestForm } from "@/components/requests/post-request-form";
import { PageEntrance } from "@/components/ui/reveal";
import { todayIso } from "@/lib/format";

export const metadata = {
  title: "Post a Request",
  description: "Tell nearby lenders what you need and borrow items that are not listed yet.",
  alternates: { canonical: "/post-request" },
};

export default function PostRequestPage() {
  const today = todayIso();

  return (
    <section className="bg-forest py-20 sm:py-24 lg:py-28">
      <PageEntrance className="shell">
        <div className="max-w-2xl mx-auto text-center">
          <div className="rounded-[20px] border border-border bg-surface p-8 sm:p-10 lg:p-12 shadow-card">
            <div className="mx-auto size-14 rounded-full bg-clay/10 text-clay flex items-center justify-center mb-6">
              <CalendarDays className="size-7" aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.4rem] mb-2">
              Can&apos;t find what you need?
            </h1>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-clay-soft sm:text-[1.12rem]">
              Tell nearby owners what you&apos;re looking for. Your request will be shown to lenders in
              Islamabad and Rawalpindi so they can offer you the item.
            </p>

            <PostRequestForm minDate={today} />

            <div className="mt-8 pt-6 border-t border-border/30 text-[0.82rem] leading-relaxed text-clay-soft/80">
              <p>Data notice: Requests are saved in Supabase only when the database tables are available. The lender request board is not connected yet.</p>
            </div>
          </div>
        </div>
      </PageEntrance>
    </section>
  );
}
