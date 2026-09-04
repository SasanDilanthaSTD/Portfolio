import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.sasan-dilantha.me", priority: 1, changeFrequency: "monthly" }];
}
