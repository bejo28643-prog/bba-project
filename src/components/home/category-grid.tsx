import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { CategoryIcon } from "@/components/listings/category-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { categories } from "@/data/sample-listings";

export function CategoryGrid() {
  return (
    <section className="bg-forest py-16 sm:py-20 lg:py-24" aria-labelledby="categories-heading">
      <div className="shell">
        <SectionHeading
          eyebrow="Browse by category"
          title={<span id="categories-heading">What do you need for the moment?</span>}
          description="Start with one of the four initial BorrowBazar categories. Every sample item below belongs to one of them."
        />

        <Reveal staggerChildren={100} className="">
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/categories/${category.slug}`}
                  className="group flex h-full flex-col rounded-[18px] border border-border bg-surface p-5 sm:p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-clay/30 hover:shadow-card-hover"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-[12px] bg-clay text-cream">
                      <CategoryIcon icon={category.icon} className="size-[1.35rem]" />
                    </span>
                    <ArrowUpRight
                      className="size-5 text-clay-soft transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-clay"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-[1.42rem] leading-tight font-medium text-cream transition-colors group-hover:text-gold">
                    {category.name}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.88rem] leading-relaxed text-clay-soft">
                    {category.description}
                  </p>

                  <p className="mt-6 border-t border-border-soft pt-4 text-[0.76rem] font-semibold text-sand/80">
                    {category.exampleItems.join(" · ")}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
