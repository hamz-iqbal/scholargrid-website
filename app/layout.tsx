import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import ChatBotGate from "@/components/Chatbot";
import SiteFooter from "@/components/SiteFooter";
import { ToolsBar } from "@/components/ToolsBar";

// Font Configuration
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

// Website Configuration
const SITE_URL = "https://scholargrid.org";
const ADSENSE_CLIENT = "ca-pub-4708685236568228";
const GA_MEASUREMENT_ID = "G-CT5CX80D93";

const GOOGLE_SCHOLAR_URL =
  "https://scholar.google.com/citations?hl=en&user=-VGaDnoAAAAJ";

const RESEARCHGATE_URL =
  "https://www.researchgate.net/profile/Hamza-Iqbal-19?ev=hdr_xprf";

// Global SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "ScholarGrid | Academic Research, Scientific Computing & Writing Guides",
    template: "%s | ScholarGrid",
  },

  description:
    "Explore free academic research guides covering scientific writing, Q1/Q2 journal publications, LaTeX, MATLAB, Python visualization, applied mathematics, artificial intelligence, and systematic literature reviews.",

  applicationName: "ScholarGrid",

  keywords: [
    "academic research",
    "academic writing",
    "Q1 research paper structure",
    "Q2 journal publication",
    "scientific writing",
    "manuscript formatting",
    "Elsevier formatting",
    "IEEE formatting",
    "LaTeX research guide",
    "MATLAB scientific visualization",
    "Python scientific visualization",
    "systematic literature review",
    "applied mathematics",
    "artificial intelligence in research",
    "computational science",
    "ScholarGrid",
  ],

  authors: [
    {
      name: "ScholarGrid",
      url: SITE_URL,
    },
  ],

  creator: "ScholarGrid",
  publisher: "ScholarGrid",

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "R-joaBU6oK5Y2WxN_RDz7f63hpLWrLt7CMKTBX6tzV8",
  },

  other: {
    "google-adsense-account": ADSENSE_CLIENT,
  },

  // Search Engine Indexing
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Open Graph Metadata
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "ScholarGrid",

    title:
      "ScholarGrid | Academic Research, Scientific Computing & Writing Guides",

    description:
      "Free educational resources for researchers covering academic writing, scientific computing, manuscript preparation, LaTeX, MATLAB, Python, and research methodology.",

    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "ScholarGrid - Academic Research and Scientific Knowledge",
      },
    ],
  },

  // Twitter / X Metadata
  twitter: {
    card: "summary_large_image",

    title: "ScholarGrid | Academic Research & Scientific Computing",

    description:
      "Explore practical academic research guides, scientific writing resources, computational methods, and publication guidance.",

    images: ["/logo.png"],
  },
};

// Structured Data: Organization + Website
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "ScholarGrid",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
      description:
        "An educational knowledge platform publishing resources on academic research, scientific writing, applied mathematics, artificial intelligence, computational science, and scientific publishing.",
      sameAs: [
        "https://www.youtube.com/@scholargrid",
        GOOGLE_SCHOLAR_URL,
        RESEARCHGATE_URL,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "ScholarGrid",
      url: SITE_URL,
      description:
        "Academic research, scientific computing, educational guides, and research methodology resources.",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Safely serialize structured data
  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <head>
        {/* Google AdSense: plain script tag (no data-nscript attribute) */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>

      <body className="relative flex min-h-full flex-col font-sans">
        {/* Google Analytics 4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>

        {/* Global Tools Bar */}
        <ToolsBar />

        {/* Main Website Content */}
        {children}

        {/* Global Footer */}
        <SiteFooter />

        {/* Chatbot */}
        <ChatBotGate />

        {/* Vercel Analytics */}
        <Analytics />

        {/* Structured Data: JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd,
          }}
        />
      </body>
    </html>
  );
}