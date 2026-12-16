"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, type ResetPasswordFormValues } from "@/lib/auth/validation";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { Button } from "@/components/ui/button";
import { PageEntrance } from "@/components/ui/reveal";
import { Input, Label, FieldError, HelpText } from "@/components/ui/form";
import { cn } from "@/lib/utils";

export default function ResetPasswordPage() {
  const methods = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });
  const { register, handleSubmit, formState: { errors } } = methods;

  const supabaseConfigured = isSupabaseConfigured();

  async function onSubmit(values: ResetPasswordFormValues) {
    if (!supabaseConfigured) {
      console.warn("Supabase not configured — reset would call");
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    const { error } = await supabase.auth.updateUser({
      password: values.password,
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
              Reset password
            </h2>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-clay-soft">
              Enter your new password below.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <Label htmlFor="password">New password</Label>
              <Input
                id="password"
                {...register("password")}
                type="password"
                placeholder="••••••••"
                className={cn("field-control h-11", errors.password && "border-red-500")}
              />
              <FieldError id="password-error" message={errors.password?.message} />
              <HelpText id="password-help">
                At least 6 characters.
              </HelpText>
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirm new password</Label>
              <Input
                id="confirmPassword"
                {...register("confirmPassword")}
                type="password"
                placeholder="••••••••"
                className={cn("field-control h-11", errors.confirmPassword && "border-red-500")}
              />
              <FieldError id="confirmPassword-error" message={errors.confirmPassword?.message} />
            </div>

            {supabaseConfigured ? null : (
              <div className="mt-4 rounded-[10px] border border-gold/30 bg-gold/10 px-4 py-3 text-[0.78rem] leading-relaxed text-clay-soft">
                <strong className="text-sand">Preview mode:</strong> Supabase credentials are not
                configured yet. Password update will not connect to a real
                backend until you add NEXT_PUBLIC_SUPABASE_URL and
                NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment.
              </div>
            )}

            <Button
              type="submit"
              disabled={!supabaseConfigured}
              className="w-full"
            >
              Update password
            </Button>
          </form>

          <p className="mt-6 text-center text-[0.88rem] leading-relaxed text-clay-soft">
            Already have a password?{" "}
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
