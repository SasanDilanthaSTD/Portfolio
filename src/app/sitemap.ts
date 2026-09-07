import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.sasan-dilantha.me", priority: 1, changeFrequency: "monthly" },
    { url: "https://www.sasan-dilantha.me/portfolio", priority: 0.9, changeFrequency: "monthly" },
    { url: "https://www.sasan-dilantha.me/story", priority: 0.8, changeFrequency: "monthly" },
  ];
}
