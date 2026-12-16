"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterFormValues } from "@/lib/auth/validation";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { PageEntrance } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Input, Label, FieldError, HelpText } from "@/components/ui/form";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const methods = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
  });
  const { register, handleSubmit, formState: { errors } } = methods;

  const supabaseConfigured = isSupabaseConfigured();

  async function onSubmit(values: RegisterFormValues) {
    if (!supabaseConfigured) {
      console.warn("Supabase not configured — register would call:", values.email);
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    const { error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          full_name: values.fullName,
        },
      },
    });
    if (error) {
      console.error("Register error:", error.message);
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
              Create an account
            </h2>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-clay-soft">
              Join BorrowBazar to borrow items nearby or list your own things
              to earn.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                {...register("fullName")}
                type="text"
                placeholder="Ayesha Mahmood"
                className={cn("field-control h-11", errors.fullName && "border-red-500")}
              />
              <FieldError id="fullName-error" message={errors.fullName?.message} />
            </div>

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

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                {...register("password")}
                type="password"
                placeholder="••••••••"
                className={cn("field-control h-11", errors.password && "border-red-500")}
              />
              <HelpText id="password-help">
                At least 6 characters.
              </HelpText>
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirm password</Label>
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
                configured yet. Registration will not connect to a real backend
                until you add NEXT_PUBLIC_SUPABASE_URL and
                NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment.
              </div>
            )}

            <Button
              type="submit"
              disabled={!supabaseConfigured}
              className="w-full"
            >
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-[0.88rem] leading-relaxed text-clay-soft">
            Already have an account?{" "}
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
