"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "@/lib/auth/validation";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { Button } from "@/components/ui/button";
import { PageEntrance } from "@/components/ui/reveal";
import { Input, Label, FieldError } from "@/components/ui/form";
import { cn } from "@/lib/utils";

export default function ForgotPasswordPage() {
  const methods = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });
  const { register, handleSubmit, formState: { errors } } = methods;

  const supabaseConfigured = isSupabaseConfigured();

  async function onSubmit(values: ForgotPasswordFormValues) {
    if (!supabaseConfigured) {
      console.warn("Supabase not configured — reset would call:", values.email);
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) {
      console.error("Reset password error:", error.message);
    }
  }

  return (
    <section className="bg-forest min-h-[calc(100vh-70px)] flex items-center justify-center px-4 py-12 sm:py-20 lg:py-24">
      <PageEntrance className="shell max-w-md">
        <div className="rounded-[22px] border border-border bg-surface p-8 sm:p-10 lg:p-12 shadow-card">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2.5 text-cream">
              <span className="font-display text-[1.5rem] leading-none font-semibold tracking-[-0.035em]">
                BorrowBazar
              </span>
            </Link>
            <h2 className="mt-5 font-display text-[2rem] leading-[1.08] font-medium text-cream sm:text-[2.4rem]">
              Forgot password
            </h2>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-clay-soft">
              Enter your email address and we&apos;ll send you a link to reset
              your password.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                {...register("email")}
                type="email"
                placeholder="name@example.com"
                className={cn("field-control h-11", errors.email && "border-red-500")}
              />
              <FieldError id="email-error" message={errors.email?.message} />
            </div>

            {supabaseConfigured ? null : (
              <div className="mt-4 rounded-[10px] border border-gold/30 bg-gold/10 px-4 py-3 text-[0.78rem] leading-relaxed text-clay-soft">
                <strong className="text-sand">Preview mode:</strong> Supabase credentials are not
                configured yet. Password reset will not send a real email until
                you add NEXT_PUBLIC_SUPABASE_URL and
                NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment.
              </div>
            )}

            <Button
              type="submit"
              disabled={!supabaseConfigured}
              className="w-full"
            >
              Send reset link
            </Button>
          </form>

          <p className="mt-6 text-center text-[0.88rem] leading-relaxed text-clay-soft">
            Remember your password?{" "}
            <Link
              href="/login"
              className="font-semibold text-clay hover:underline underline decoration-clay/60 underline-offset-4"
            >
              Sign in
            </Link>
          </p>
        </div>
      </PageEntrance>
    </section>
  );
}
