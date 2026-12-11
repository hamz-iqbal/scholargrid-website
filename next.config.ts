import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/blog/literature-review-extraction-matrix",
        destination: "/blog/literature-review-extraction-matrix-notion-excel",
        permanent: true,
      },
      {
        source: "/blog/ai-hallucinations-data-privacy-grant-compliance-checklist",
        destination: "/blog/us-federal-research-compliance-ai-grant-writing",
        permanent: true,
      },
      {
        source: "/blog/how-to-identify-research-gap",
        destination: "/blog/identify-a-real-research-gap",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;