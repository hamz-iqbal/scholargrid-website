
import type { MetadataRoute } from "next";

const BASE_URL = "https://scholargrid.org";

export default function sitemap(): MetadataRoute.Sitemap {
  // Core website pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // All published blog articles
  const blogSlugs = [
    "ai-in-scientific-research",
    "best-ai-tools-for-literature-review",
    "contour-visualizations",
    "fast-review-q1-q2-journals",
    "formatting-guide",
    "identify-a-real-research-gap",
    "organize-research-papers-and-notes",
    "paper-rejection-reasons",
    "python-vs-matlab-scientific-computing",
    "q1-q2-manuscript-formatting-avoid-rejection",
    "q1-research-paper-structure",
    "systematic-literature-review-guide",
  ];

  const blogPages: MetadataRoute.Sitemap = blogSlugs.map(
    (slug) => ({
      url: `${BASE_URL}/blog/${slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  // Return all website URLs
  return [...staticPages, ...blogPages];
}
