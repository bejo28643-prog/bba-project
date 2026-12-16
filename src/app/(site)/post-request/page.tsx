import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageEntrance, Reveal } from "@/components/ui/reveal";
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
            <h2 className="mt-4 font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.4rem] mb-2">
              Can&apos;t find what you need?
            </h2>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-clay-soft sm:text-[1.12rem]">
              Tell nearby owners what you&apos;re looking for. Your request will be shown to lenders in
              Islamabad and Rawalpindi so they can offer you the item.
            </p>

            <form className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" action="/post-request" method="post">
              <div>
                <label className="block text-[0.84rem] font-semibold text-sand mb-1.5">What do you need?</label>
                <input type="text" name="item" placeholder="e.g. cordless drill, garment steamer, folding table" className="field-control h-11" required />
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
                <label className="block text-[0.84rem] font-semibold text-sand mb-1.5">When do you need it?</label>
                <div className="grid grid-cols-2 gap-2">
                  <input type="date" name="from" min={today} className="field-control h-11" />
                  <input type="date" name="to" min={today} className="field-control h-11" />
                </div>
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
                <label className="block text-[0.84rem] font-semibold text-sand mb-1.5">Preferred location?</label>
                <select name="city" className="field-control h-11">
                  <option value="">Any</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                </select>
              </div>

              <Reveal delay={150} className="mt-4 sm:mt-0 col-span-2 lg:col-span-2 lg:grid-column-span auto">
                <Button type="submit" className="w-full">
                  Post my request
                </Button>
              </Reveal>
            </form>

            <div className="mt-8 pt-6 border-t border-border/30 text-[0.82rem] leading-relaxed text-clay-soft/80">
              <p>Prototype notice: This is a preview gate — requests are not processed live. They are shown as sample entries in the prototype.</p>
            </div>
          </div>
        </div>
      </PageEntrance>
    </section>
  );
}
