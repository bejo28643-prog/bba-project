"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, RefreshCcw } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CITIES,
  CONDITIONS,
  type ListingCondition,
} from "@/types/marketplace";
import type { DashboardListing } from "@/types/dashboard";

/* ------------------------------------------------------------------ */
/*  Validation schema                                                 */
/* ------------------------------------------------------------------ */

// Keep all values as strings in the form; convert to numbers on submit.
const listingFormSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters.").max(100, "Title is too long."),
  categorySlug: z.string().min(1, "Please select a category."),
  brand: z.string().max(100, "Brand name is too long.").optional().or(z.literal("")),
  description: z.string().min(10, "Description must be at least 10 characters.").max(1000, "Description is too long."),
  condition: z.enum(CONDITIONS as unknown as [ListingCondition, ...ListingCondition[]]),
  conditionNotes: z.string().max(500, "Condition notes are too long."),
  existingDamage: z.string().max(500, "Existing damage details are too long."),
  rentalRules: z.string().max(1000, "Rental rules are too long."),
  returnExpectations: z.string().max(500, "Return expectations are too long."),
  retailValuePkr: z
    .string()
    .refine((val) => !val || /^\d+$/.test(val), "Retail value must be a whole number.")
    .optional(),
  dailyRatePkr: z
    .string()
    .refine((val) => /^\d+$/.test(val), "Daily rate must be a whole number.")
    .refine((val) => Number(val) > 0, "Daily rate must be greater than zero."),
  depositPkr: z
    .string()
    .refine((val) => /^\d+$/.test(val), "Deposit must be a whole number.")
    .refine((val) => Number(val) >= 0, "Deposit must be zero or more."),
  deliveryAvailable: z.boolean(),
  deliveryFeePkr: z
    .string()
    .refine((val) => /^\d*$/.test(val), "Delivery fee must be a whole number.")
    .refine((val) => !val || Number(val) >= 0, "Delivery fee must be zero or more."),
  returnFeePkr: z
    .string()
    .refine((val) => /^\d*$/.test(val), "Return fee must be a whole number.")
    .refine((val) => !val || Number(val) >= 0, "Return fee must be zero or more."),
  pickupNote: z.string().max(300, "Pickup note is too long."),
  city: z.enum(CITIES as unknown as ["Islamabad", "Rawalpindi"]),
  area: z.string().min(1, "Please enter your area/neighbourhood.").max(100, "Area name is too long."),
  minRentalDays: z
    .string()
    .refine((val) => /^\d+$/.test(val), "Minimum days must be a whole number.")
    .refine((val) => Number(val) >= 1, "Minimum rental days must be at least 1."),
  maxRentalDays: z
    .string()
    .refine((val) => /^\d+$/.test(val), "Maximum days must be a whole number.")
    .refine((val) => Number(val) >= 1, "Maximum rental days must be at least 1."),
  status: z.enum(["published", "draft"]).optional(),
});

export type ListingFormValues = z.infer<typeof listingFormSchema>;

/* ------------------------------------------------------------------ */
/*  Default values                                                    */
/* ------------------------------------------------------------------ */

const defaultValues: ListingFormValues = {
  title: "",
  categorySlug: "",
  brand: "",
  description: "",
  condition: "Good",
  conditionNotes: "",
  existingDamage: "",
  rentalRules: "",
  returnExpectations: "",
  retailValuePkr: undefined,
  dailyRatePkr: "",
  depositPkr: "",
  deliveryAvailable: false,
  deliveryFeePkr: "",
  returnFeePkr: "",
  pickupNote: "",
  city: "Islamabad",
  area: "",
  minRentalDays: "1",
  maxRentalDays: "14",
  status: "published",
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

interface ListingFormProps {
  initialData?: DashboardListing | null;
  initialValues?: Partial<ListingFormValues>;
  isEditing?: boolean;
  onSubmit: (values: ListingFormValues) => void | Promise<void>;
  isLoading?: boolean;
}

export function ListingForm({ initialData, initialValues, isEditing = false, onSubmit, isLoading = false }: ListingFormProps) {
  const [images, setImages] = useState<{ src: string; alt: string }[]>(
    initialData?.image ? [{ src: initialData.image, alt: `Photo of ${initialData.title}` }] : [],
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ListingFormValues>({
    resolver: zodResolver(listingFormSchema),
    defaultValues: {
      ...defaultValues,
      ...(initialData && {
        title: initialData.title,
        categorySlug: initialData.categoryName
          ? "basic-tools"
          : "",
        dailyRatePkr: String(initialData.dailyRatePkr),
        depositPkr: String(initialData.depositPkr),
        city: (initialData.city ?? "Islamabad") as ListingFormValues["city"],
        area: initialData.city ? "G-11" : "",
      }),
      ...(initialValues ?? {}),
    },
  }) as ReturnType<typeof useForm<ListingFormValues>>;

  const onFormSubmit: Parameters<typeof form.handleSubmit>[0] = async (values) => {
    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-6">
      {/* Title */}
      <FormField
        label="Item title"
        description="What would you call this item in a search?"
        {...form.register("title")}
        error={form.formState.errors.title?.message}
      />

      {/* Category */}
      <FormField
        label="Category"
        description="Choose the category that best fits your item."
        {...form.register("categorySlug")}
        error={form.formState.errors.categorySlug?.message}
        asSelect
        options={[
          { value: "basic-tools", label: "Basic Tools" },
          { value: "clothing-care", label: "Clothing Care" },
          { value: "household-utility", label: "Household Utility" },
          { value: "gathering-outdoor", label: "Gathering & Outdoor" },
        ]}
      />

      {/* Brand (optional) */}
      <FormField
        label="Brand (optional)"
        description="Brand or manufacturer name, if known."
        {...form.register("brand")}
        error={form.formState.errors.brand?.message}
      />

      {/* Description */}
      <FormField
        label="Description"
        description="Tell borrowers what the item is, what it does and who it's for."
        asTextarea
        {...form.register("description")}
        error={form.formState.errors.description?.message}
      />

      {/* Condition */}
      <FormField
        label="Condition"
        description="How would you rate the item's condition?"
        asSelect
        {...form.register("condition")}
        error={form.formState.errors.condition?.message}
        options={CONDITIONS.map((c) => ({ value: c, label: c }))}
      />

      {/* Condition notes */}
      <FormField
        label="Condition notes"
        description="Any wear, scratches or quirks a borrower should know about."
        asTextarea
        {...form.register("conditionNotes")}
        error={form.formState.errors.conditionNotes?.message}
      />

      {/* Existing damage */}
      <FormField
        label="Existing damage or limitations"
        description="Be honest about any faults. This protects both sides."
        asTextarea
        {...form.register("existingDamage")}
        error={form.formState.errors.existingDamage?.message}
      />

      {/* Rental rules */}
      <FormField
        label="Rental rules"
        description="One rule per line. What can and can't the borrower do with the item?"
        asTextarea
        {...form.register("rentalRules")}
        error={form.formState.errors.rentalRules?.message}
        hint="Example: For indoor use only. Return clean and dry."
      />

      {/* Return expectations */}
      <FormField
        label="Return expectations"
        description="How should the borrower return the item?"
        asTextarea
        {...form.register("returnExpectations")}
        error={form.formState.errors.returnExpectations?.message}
        hint="Example: Wipe clean, fold flat and return by the agreed date."
      />

      {/* Retail value */}
      <FormField
        label="Retail value (optional)"
        description="What would a new equivalent cost? Used for the 10%â€“25% daily rate guideline."
        inputClassName="text-right"
        {...form.register("retailValuePkr")}
        error={form.formState.errors.retailValuePkr?.message}
        prefix="Rs."
      />

      <div className="bg-clay/[0.04] rounded-[14px] p-5 border border-border/30">
        <h3 className="text-[0.8rem] font-bold tracking-[0.1em] uppercase text-clay-soft mb-4">
          Pricing
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Daily rate (Rs.)"
            description="What you charge per day of rental."
            inputClassName="text-right"
            {...form.register("dailyRatePkr")}
            error={form.formState.errors.dailyRatePkr?.message}
            prefix="Rs."
          />
          <FormField
            label="Refundable deposit (Rs.)"
            description="Separate from the rental fee. Returned after check-in."
            inputClassName="text-right"
            {...form.register("depositPkr")}
            error={form.formState.errors.depositPkr?.message}
            prefix="Rs."
          />
        </div>

        <div className="mt-4 pt-4 border-t border-border/30">
          <h3 className="text-[0.8rem] font-bold tracking-[0.1em] uppercase text-clay-soft mb-4">
            Delivery &amp; return
          </h3>
          <div className="flex items-center gap-3 mb-4">
            <input
              id="delivery-available"
              type="checkbox"
              className="size-4 shrink-0 accent-[#B08A5B] rounded border-clay/40 bg-surface"
              {...form.register("deliveryAvailable")}
            />
            <label htmlFor="delivery-available" className="text-clay-soft/90 text-sm">
              Offer delivery at a separate charge
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Delivery fee (Rs.)"
              description="Illustrative one-way delivery estimate."
              inputClassName="text-right"
              {...form.register("deliveryFeePkr")}
              error={form.formState.errors.deliveryFeePkr?.message}
              prefix="Rs."
            />
            <FormField
              label="Return fee (Rs.)"
              description="Illustrative return estimate."
              inputClassName="text-right"
              {...form.register("returnFeePkr")}
              error={form.formState.errors.returnFeePkr?.message}
              prefix="Rs."
            />
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="bg-clay/[0.04] rounded-[14px] p-5 border border-border/30">
        <h3 className="text-[0.8rem] font-bold tracking-[0.1em] uppercase text-clay-soft mb-4">
          Location
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="City"
            description="Islamabad or Rawalpindi."
            asSelect
            {...form.register("city")}
            error={form.formState.errors.city?.message}
            options={CITIES.map((c) => ({ value: c, label: c }))}
          />
          <FormField
            label="Area / neighbourhood"
            description="Your area, e.g. G-11, F-10, Bahria Town Phase 7."
            {...form.register("area")}
            error={form.formState.errors.area?.message}
          />
        </div>
      </div>

      {/* Rental duration */}
      <FormField
        label="Minimum rental days"
        description="Shortest rental period you accept."
        inputClassName="text-right"
        {...form.register("minRentalDays")}
        error={form.formState.errors.minRentalDays?.message}
      />
      <FormField
        label="Maximum rental days"
        description="Longest rental period you accept."
        inputClassName="text-right"
        {...form.register("maxRentalDays")}
        error={form.formState.errors.maxRentalDays?.message}
      />

      {/* Pickup note */}
      <FormField
        label="Pickup note"
        description="Where and how can the borrower pick up the item?"
        asTextarea
        {...form.register("pickupNote")}
        error={form.formState.errors.pickupNote?.message}
        hint="Example: Pickup from G-11, Islamabad. Ring the bell and ask for Sana."
      />

      {/* Images */}
      <div className="space-y-3">
        <label className="block text-[0.84rem] font-bold text-sand">Photos</label>
        <p className="text-[0.8rem] text-clay-soft/70">
          Add clear photos of the item. Sample images are used until real uploads are connected.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {images.map((img, index) => (
            <div key={index} className="relative aspect-[4/3] rounded-[12px] overflow-hidden border border-border bg-clay/[0.05]">
              <Image
                  src={img.src}
                  alt={img.alt}
                  className="size-full object-cover"
                  loading="lazy"
                  width={200}
                  height={150}
                />
              <button
                type="button"
                onClick={() => setImages((prev) => prev.filter((_, i) => i !== index))}
                aria-label={`Remove photo ${index + 1}`}
                className="absolute top-2 right-2 size-7 rounded-full bg-clay/[0.8] text-cream flex items-center justify-center hover:bg-clay transition-colors"
              >
                <Minus className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => {
              setImages((prev) => [
                ...prev,
                { src: "/images/products/cordless-drill.jpg", alt: "Sample item photo" },
              ]);
            }}
            className="aspect-[4/3] rounded-[12px] border border-dashed border-border/50 flex flex-col items-center justify-center gap-2 text-clay-soft hover:border-gold/50 hover:text-gold transition-colors group"
          >
            <Plus className="size-5" aria-hidden="true" />
            <span className="text-[0.78rem] font-medium">Add photo</span>
          </button>
        </div>
      </div>

      {/* Submit */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border/30">
        <button
          type="submit"
          disabled={isLoading || isSubmitting}
          className={cn(
            buttonVariants({ variant: "primary", size: "lg" }),
            "w-full sm:w-auto",
          )}
        >
          {isSubmitting ? (
            <>
              <RefreshCcw className="size-4 mr-2 animate-spin" aria-hidden="true" />
              Savingâ€¦
            </>
          ) : initialData || isEditing ? (
            "Update listing"
          ) : (
            "Publish listing"
          )}
        </button>
        <Link
          href="/lender/listings"
          className={cn(
            buttonVariants({ variant: "outlineLight", size: "lg" }),
            "w-full sm:w-auto text-center",
          )}
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  Sub-components                                                    */
/* ------------------------------------------------------------------ */

interface FormFieldProps {
  label: string;
  description?: string;
  hint?: string;
  error?: string | undefined;
  asSelect?: boolean;
  asTextarea?: boolean;
  inputClassName?: string;
  prefix?: string;
  options?: { value: string; label: string }[];
  [key: string]: unknown;
}

function FormField({
  label,
  description,
  hint,
  error,
  asSelect = false,
  asTextarea = false,
  inputClassName = "",
  prefix,
  options,
  ...props
}: FormFieldProps) {
  const isInvalid = !!error;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline gap-2">
        <label className="text-[0.82rem] font-semibold text-clay-soft/90">{label}</label>
        {prefix && <span className="text-[0.78rem] text-clay-soft/60">{prefix}</span>}
      </div>
      {description && (
        <p className="text-[0.76rem] text-clay-soft/60">{description}</p>
      )}
      <div className="relative">
        {asSelect && options ? (
          <select
            className={cn(
              "field-control h-11 w-full rounded-[10px] border border-border bg-surface px-3.5 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:bg-surface/50 disabled:text-clay-soft/40",
              inputClassName,
              isInvalid && "border-gold/50 focus-visible:outline-gold",
            )}
            {...(props as Record<string, unknown>)}
          >
            <option disabled value="">{`Select ${label.toLowerCase()}`}</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : asTextarea ? (
          <textarea
            className={cn(
              "field-control min-h-[100px] w-full rounded-[10px] border border-border bg-surface px-3.5 py-3 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              inputClassName,
              isInvalid && "border-gold/50 focus-visible:outline-gold",
            )}
            {...(props as Record<string, unknown>)}
          />
        ) : (
          <div className="flex items-center">
            {prefix && (
              <span className="absolute left-3.5 text-[0.88rem] text-clay-soft/60">
                {prefix}
              </span>
            )}
            <input
              className={cn(
                "field-control h-11 w-full rounded-[10px] border border-border bg-surface px-3.5 text-sm text-cream transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                prefix && "pl-10",
                inputClassName,
                isInvalid && "border-gold/50 focus-visible:outline-gold",
              )}
              {...(props as Record<string, unknown>)}
            />
          </div>
        )}
        {isInvalid && error && (
          <p className="mt-1 text-[0.72rem] text-gold-soft">{error}</p>
        )}
      </div>
      {hint && (
        <p className="text-[0.72rem] italic text-clay-soft/60">{hint}</p>
      )}
    </div>
  );
}



