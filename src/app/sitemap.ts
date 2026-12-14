import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // Add the production domain here when it is confirmed.
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!baseUrl) return [];
  return [{ url: baseUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
