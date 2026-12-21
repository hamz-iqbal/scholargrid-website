import type { MetadataRoute } from "next";

const BASE_URL = "https://scholargrid.org";

type SitemapEntry = MetadataRoute.Sitemap[number];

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
      url: `${BASE_URL}/about-us`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/about-us`,
      changeFrequency: "monthly",
      priority: 0.7,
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

  // All published blog articles.
  // lastModified: "YYYY-MM-DD". Sirf asli date likhein, warna khali chhod dein.
  const blogPosts: { slug: string; lastModified?: string }[] = [
    { slug: "ai-in-scientific-research", lastModified: "2026-11-18" },
    { slug: "best-ai-tools-for-literature-review" },
    { slug: "contour-visualizations" },
    { slug: "fast-review-q1-q2-journals" },
    { slug: "formatting-guide" },
    { slug: "identify-a-real-research-gap" },
    { slug: "organize-research-papers-and-notes" },
    { slug: "paper-rejection-reasons" },
    { slug: "python-vs-matlab-scientific-computing", lastModified: "2026-11-21" },
    { slug: "q1-q2-manuscript-formatting-avoid-rejection" },
    { slug: "q1-research-paper-structure" },
    { slug: "systematic-literature-review-guide" },
    { slug: "ai-literature-review-q1-rejection" },
    
    {
      slug: "nsf-nih-ai-research-proposal-compliance-guide-2027",
      lastModified: "2026-12-03",
    },
    {
      slug: "literature-review-extraction-matrix-notion-excel",
      lastModified: "2026-12-04",
    },
    {
      slug: "us-federal-research-compliance-ai-grant-writing",
      lastModified: "2026-12-06",
    },
    { slug: "us-q1-journal-publishing-guide", lastModified: "2026-12-06" },
    {
      slug: "structure-q1-journal-paper-pass-desk-review",
      lastModified: "2026-12-06",
    },
     {slug: "peer-review-response-strategy-tough-reviewers",
      lastModified: "2026-12-08",
    },
    { slug: "publication-ready-figures-python-matlab",
      lastModified: "2026-12-11", },
       { slug: "reproducibility-checklist-computational-numerical-research",
      lastModified: "2026-12-12", },
      { slug: "cover-letter-high-impact-q1-journals",
      lastModified: "2026-12-20", },
      { slug: "choosing-between-open-access-and-subscription-models",
      lastModified: "2026-12-21", },       
  ];

  const blogPages: MetadataRoute.Sitemap = blogPosts.map(
    ({ slug, lastModified }): SitemapEntry => ({
      url: `${BASE_URL}/blog/${slug}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  // Return all website URLs
  return [...staticPages, ...blogPages];
}