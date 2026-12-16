import { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/categories/basic-tools",
    "/categories/clothing-care",
    "/categories/gathering-outdoor",
    "/categories/household-utility",
    "/contact",
    "/faq",
    "/forgot-password",
    "/how-it-works",
    "/list-your-item",
    "/login",
    "/post-request",
    "/pricing",
    "/privacy",
    "/register",
    "/reset-password",
    "/rentals",
    "/safety",
    "/terms",
  ].map(
    (route): MetadataRoute.Sitemap[number] => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: route === "" ? 1 : 0.8,
    }),
  );

  return [...staticRoutes];
}
