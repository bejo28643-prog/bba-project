"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "@/lib/auth/validation";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/browser";
import { PageEntrance } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Input, Label, FieldError } from "@/components/ui/form";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const methods = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { register, handleSubmit, formState: { errors } } = methods;

  const supabaseConfigured = isSupabaseConfigured();

  async function onSubmit(values: LoginFormValues) {
    if (!supabaseConfigured) {
      console.warn("Supabase not configured — login would call:", values.email);
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    });
    if (error) {
      console.error("Login error:", error.message);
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
              Sign in
            </h2>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-clay-soft">
              Welcome back. Enter your email and password to access your
              BorrowBazar account.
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

            <div>
              <div className="flex items-end justify-between">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="/forgot-password"
                  className="text-[0.78rem] font-semibold text-clay hover:underline underline decoration-clay/60 underline-offset-4"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                {...register("password")}
                type="password"
                placeholder="••••••••"
                className={cn("field-control h-11", errors.password && "border-red-500")}
              />
              <FieldError id="password-error" message={errors.password?.message} />
            </div>

            {supabaseConfigured ? null : (
              <div className="mt-4 rounded-[10px] border border-gold/30 bg-gold/10 px-4 py-3 text-[0.78rem] leading-relaxed text-clay-soft">
                <strong className="text-sand">Preview mode:</strong> Supabase credentials are not
                configured yet. Sign-in will not connect to a real backend until
                you add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
                to your environment.
              </div>
            )}

            <Button
              type="submit"
              disabled={!supabaseConfigured}
              className="w-full"
            >
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-[0.88rem] leading-relaxed text-clay-soft">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-clay hover:underline underline decoration-clay/60 underline-offset-4"
            >
              Create one
            </Link>
          </p>
        </div>
      </PageEntrance>
    </section>
  );
}
