/**
 * Normalised user shape returned by auth helpers.
 * Does not extend Supabase's User to avoid type incompatibilities.
 */
export interface AuthUser {
  id: string;
  email: string | null;
  display_name?: string | null;
  role?: string | null;
}

/**
 * Normalises a Supabase user into the app's auth user shape.
 */
export function toAuthUser(user: { id: string; email: string | null; user_metadata?: Record<string, unknown> } | null): AuthUser | null {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    display_name: user.user_metadata?.display_name as string | undefined,
    role: user.user_metadata?.role as string | undefined,
  };
}

/**
 * Determines whether a path is a public auth route (login/register/etc.)
 * that should not redirect authenticated users.
 */
export function isPublicAuthRoute(pathname: string): boolean {
  const publicRoutes = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/auth/callback",
  ];
  return publicRoutes.includes(pathname);
}
