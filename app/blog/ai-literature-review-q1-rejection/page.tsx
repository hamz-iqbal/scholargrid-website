import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle2,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  List,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* SEO: metadata, FAQs and structured data                             */
/* ------------------------------------------------------------------ */

/* Set NEXT_PUBLIC_SITE_URL in .env if your domain differs (no trailing slash) */
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.scholargrid.org"
).replace(/\/$/, "");

const SLUG = "/blog/ai-literature-review-q1-rejection";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const TITLE =
  "Beyond ChatGPT: How to Write an AI-Assisted Literature Review That Survives Q1 Peer Review";
const DESCRIPTION =
  "Why raw ChatGPT literature reviews fail Q1 screening, and a five-step Human-in-the-Loop protocol for search logs, verified extraction, PRISMA reporting and honest AI disclosure.";

export const metadata: Metadata = {
  /* If your root layout already uses title.template "%s | ScholarGrid",
     keep this plain string; otherwise append " | ScholarGrid". */
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "ChatGPT literature review",
    "AI literature review Q1 journal",
    "fabricated citations ChatGPT",
    "human-in-the-loop literature review",
    "PRISMA 2020 and PRISMA-S",
    "literature extraction matrix",
    "desk rejection review article",
    "AI use disclosure journals",
    "systematic review search strings",
    "research integrity AI",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
 openGraph: {
  type: "article",
  url: PAGE_URL,
  siteName: "ScholarGrid",
  title: `${TITLE} | ScholarGrid`,
  description: DESCRIPTION,
  publishedTime: "2026-11-18T00:00:00Z",
  modifiedTime: "2026-12-16T00:00:00Z",
  authors: [`${SITE_URL}/about-us`],
},
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

type Faq = { q: string; a: string };

const faqs: Faq[] = [
  {
    q: "Can I use ChatGPT to write a literature review for a Q1 journal?",
    a: "You can use AI for tasks where errors are cheap to detect, such as vocabulary expansion, language polishing, structure suggestions and first-pass extraction from documents you hold. You should not use it to generate citations, state findings from memory or judge the significance of a gap. The author remains accountable for every sentence and every reference.",
  },
  {
    q: "How often does ChatGPT fabricate citations?",
    a: "In a study of 636 citations across 42 topics, Walters and Wilder (2023) found that 55% of GPT-3.5 citations and 18% of GPT-4 citations were fabricated, with substantive errors in many of the real ones. Newer models and retrieval-augmented tools may perform differently, so treat those figures as a floor for caution, not a current benchmark, and verify every reference yourself.",
  },
  {
    q: "Will a journal reject my review just because I used AI?",
    a: "No. Rejection follows when AI use replaces the procedures that give a review its authority: reproducible searches, transparent selection, structured extraction and critical synthesis. A researcher who builds the audit trail a reviewer expects can use AI as a fast but fallible assistant without giving up rigor.",
  },
  {
    q: "What is PRISMA-S and why does it matter?",
    a: "PRISMA-S is an extension to PRISMA 2020 that focuses on reporting literature searches. It exists because search reporting in published reviews was often too incomplete to repeat, and it provides a checklist covering databases, full search strategies, filters, date limits and supplementary methods.",
  },
  {
    q: "What is a literature extraction matrix?",
    a: "It is a table with one row per study and fixed columns for design, sample, setting, measures, findings and limitations. It is the evidence that your synthesis rests on data rather than impression, and it lets anyone verify claims such as “most studies report a positive effect.”",
  },
  {
    q: "Do I have to disclose my use of AI tools?",
    a: "Check the target journal’s current policy before submission, because publishers differ and their rules continue to evolve. Disclose tool use accurately and specifically instead of vaguely, and keep a record of what the tool was used for.",
  },
  {
    q: "Is the “80% of AI reviews are rejected” figure real?",
    a: "No. The figure is a rhetorical estimate of how often unaided AI reviews fail at the screening stage, and no published audit measures it. The mechanisms described in this article are well documented, but the exact percentage should be treated as illustrative.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${PAGE_URL}#article`,
      headline:
        "Beyond ChatGPT: AI-Assisted Literature Reviews That Survive Q1 Peer Review",
      description: DESCRIPTION,
      datePublished: "2026-12-02",
      dateModified: "2026-12-18",
      inLanguage: "en",
      mainEntityOfPage: PAGE_URL,
     author: {
  "@type": "Organization",
  name: "ScholarGrid Research Team",
  url: `${SITE_URL}/about-us`,
},
      publisher: {
        "@type": "Organization",
        name: "ScholarGrid",
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Knowledge Library",
          item: `${SITE_URL}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Beyond ChatGPT: AI Literature Reviews for Q1",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Table of contents                                                   */
/* ------------------------------------------------------------------ */

const contents = [
  { id: "introduction", title: "Executive Summary" },
  { id: "illusion", title: "The Illusion of Efficiency" },
  { id: "hallucinations", title: "Hallucinations and Phantom Citations" },
  { id: "synthesis", title: "Summary vs. Critical Analysis" },
  { id: "desk-rejection", title: "Anatomy of a Q1 Desk Rejection" },
  { id: "protocol", title: "The Human-in-the-Loop Protocol" },
  { id: "matrix", title: "Q1 Literature Review Matrix" },
  { id: "architecture", title: "The Hybrid Workflow Architecture" },
  { id: "guidelines", title: "Guidelines for Scholars and Editors" },
  { id: "faq", title: "FAQs" },
  { id: "conclusion", title: "Conclusion" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/systematic-literature-review-guide",
    title: "Systematic Literature Review Guide",
    text: "Plan, search and report a rigorous literature review.",
  },
  {
    href: "/blog/identify-a-real-research-gap",
    title: "How to Identify a Real Research Gap",
    text: "Build a literature matrix and write a defensible gap statement.",
  },
  {
    href: "/blog/organize-research-papers-and-notes",
    title: "How to Organize Research Papers and Notes",
    text: "A five-stage workflow from capture to weekly review.",
  },
  {
    href: "/blog/paper-rejection-reasons",
    title: "Why Journals Reject Papers",
    text: "The most common rejection reasons and how to avoid them.",
  },
];

/* ------------------------------------------------------------------ */
/* Reusable components                                                 */
/* ------------------------------------------------------------------ */

const linkClass =
  "font-medium text-blue-800 underline decoration-blue-300 underline-offset-2 transition hover:text-blue-950";

/** Internal link to another ScholarGrid page */
function Int({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

/** External authoritative link */
function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {children}
    </a>
  );
}

function Cite({ n }: { n: number }) {
  return (
    <a
      href={`#ref${n}`}
      className="font-semibold text-blue-800 transition hover:text-blue-950 hover:underline"
    >
      [{n}]
    </a>
  );
}

function ArticleFigure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="my-7 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="bg-slate-50 p-3 sm:p-5">
        <Image
          src={src}
          alt={alt}
          width={1400}
          height={1200}
          className="mx-auto h-auto max-h-[640px] w-full rounded-lg object-contain"
        />
      </div>
      <figcaption className="border-t border-slate-100 px-4 py-3 text-center text-xs leading-relaxed text-slate-500 sm:px-6 sm:text-sm">
        {caption}
      </figcaption>
    </figure>
  );
}

function SectionHeading({
  id,
  number,
  children,
}: {
  id: string;
  number?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-28 pt-8">
      {number && (
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-800">
          {number}
        </p>
      )}

      <h2 className="font-serif text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-[28px]">
        {children}
      </h2>

      <div className="mt-3 h-1 w-10 rounded-full bg-blue-800" />
    </div>
  );
}

function SubHeading({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <h3
      id={id}
      className="mt-7 scroll-mt-28 font-serif text-xl font-bold text-slate-950"
    >
      {children}
    </h3>
  );
}

function Callout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-6 rounded-lg border border-blue-100 bg-blue-50/60 p-4">
      <p className="text-sm font-bold text-blue-950">{title}</p>
      <p className="mt-1.5 text-sm leading-[1.8] text-slate-700">{children}</p>
    </div>
  );
}

/** Boxed bullet list. tone="flag" for Reviewer Red Flags, "tip" for Pro-Tips */
function BoxList({
  title,
  items,
  tone,
}: {
  title: string;
  items: React.ReactNode[];
  tone: "flag" | "tip";
}) {
  const wrap =
    tone === "flag"
      ? "border-rose-200 bg-rose-50/70"
      : "border-emerald-200 bg-emerald-50/60";
  const heading = tone === "flag" ? "text-rose-900" : "text-emerald-900";
  const dot = tone === "flag" ? "bg-rose-500" : "bg-emerald-600";

  return (
    <div className={`my-6 rounded-lg border p-4 sm:p-5 ${wrap}`}>
      <p className={`text-sm font-bold ${heading}`}>{title}</p>
      <ul className="mt-3 space-y-2.5">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex gap-3 text-sm leading-[1.8] text-slate-700"
          >
            <span
              aria-hidden="true"
              className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DataTable({
  caption,
  headers,
  rows,
  minWidthClass,
  note,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
  minWidthClass: string;
  note?: string;
}) {
  return (
    <div className="my-6">
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="overflow-x-auto">
          <table
            className={`w-full ${minWidthClass} border-collapse text-left text-sm`}
          >
            <caption className="sr-only">{caption}</caption>
            <thead>
              <tr className="bg-blue-950 text-white">
                {headers.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr
                  key={row[0]}
                  className={`border-b border-slate-100 align-top ${
                    rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50"
                  }`}
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={`px-4 py-3.5 leading-relaxed ${
                        cellIndex === 0
                          ? "font-semibold text-slate-900"
                          : "text-slate-600"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {note && (
        <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
          {note}
        </p>
      )}
    </div>
  );
}

const P = "text-[15px] leading-[1.85] text-slate-700";

/* ------------------------------------------------------------------ */
/* Article body                                                        */
/* ------------------------------------------------------------------ */

function ArticleBody() {
  const comparison = [
    ["Citation integrity", "Plausible but sometimes fabricated or misattributed references (Walters & Wilder, 2023)", "Every reference real, correctly described and resolvable", "Insert all citations from a reference manager; verify each DOI manually"],
    ["Search transparency", "No databases, strings or dates; no reproducible search", "Named databases, full Boolean strings, dates, filters (Rethlefsen et al., 2021)", "Build and log queries yourself; report them in the methods section"],
    ["Selection criteria", "Implicit and unstated", "Explicit inclusion/exclusion criteria applied before screening", "Define criteria in advance; document screening decisions and counts"],
    ["Reporting standard", "No flow diagram or checklist", "PRISMA 2020 checklist and flow diagram where applicable (Page et al., 2021)", "Maintain screening log; produce flow diagram from real counts"],
    ["Data extraction", "Narrative written directly, no structured table", "Extraction matrix supporting all synthesis claims", "AI-assisted extraction from supplied full texts, human-verified with page references"],
    ["Depth of analysis", "Study-by-study summary, consensus framing", "Critical synthesis, conflict analysis, assumptions questioned (Sandberg & Alvesson, 2011)", "Matrix-based pattern analysis and problematization by the author"],
    ["Accountability and disclosure", "Authorship of claims unclear", "Author accountable for all content; AI use disclosed per journal policy", "Audit pass plus an accurate AI-use statement"],
  ];

  const referenceList: React.ReactNode[] = [
    <>
      Z. Ji et al., “Survey of hallucination in natural language generation,”{" "}
      <i>ACM Computing Surveys</i>, vol. 55, no. 12, Art. no. 248, 2023.{" "}
      <Ext href="https://doi.org/10.1145/3571730">doi:10.1145/3571730</Ext>
    </>,
    <>
      M. J. Page et al., “The PRISMA 2020 statement: An updated guideline for
      reporting systematic reviews,” <i>BMJ</i>, vol. 372, Art. no. n71,
      2021.{" "}
      <Ext href="https://doi.org/10.1136/bmj.n71">doi:10.1136/bmj.n71</Ext>
    </>,
    <>
      M. L. Rethlefsen, S. Kirtley, S. Waffenschmidt, A. P. Ayala, D. Moher,
      M. J. Page, and J. B. Koffel, “PRISMA-S: An extension to the PRISMA
      statement for reporting literature searches in systematic reviews,”{" "}
      <i>Systematic Reviews</i>, vol. 10, Art. no. 39, 2021.{" "}
      <Ext href="https://doi.org/10.1186/s13643-020-01542-z">
        doi:10.1186/s13643-020-01542-z
      </Ext>
    </>,
    <>
      J. Sandberg and M. Alvesson, “Ways of constructing research questions:
      Gap-spotting or problematization?” <i>Organization</i>, vol. 18, no. 1,
      pp. 23–44, 2011.{" "}
      <Ext href="https://doi.org/10.1177/1350508410372151">
        doi:10.1177/1350508410372151
      </Ext>
    </>,
    <>
      H. Snyder, “Literature review as a research methodology: An overview
      and guidelines,” <i>Journal of Business Research</i>, vol. 104, pp.
      333–339, 2019.{" "}
      <Ext href="https://doi.org/10.1016/j.jbusres.2019.07.039">
        doi:10.1016/j.jbusres.2019.07.039
      </Ext>
    </>,
    <>
      D. Tranfield, D. Denyer, and P. Smart, “Towards a methodology for
      developing evidence-informed management knowledge by means of
      systematic review,” <i>British Journal of Management</i>, vol. 14, no.
      3, pp. 207–222, 2003.{" "}
      <Ext href="https://doi.org/10.1111/1467-8551.00375">
        doi:10.1111/1467-8551.00375
      </Ext>
    </>,
    <>
      W. H. Walters and E. I. Wilder, “Fabrication and errors in the
      bibliographic citations generated by ChatGPT,”{" "}
      <i>Scientific Reports</i>, vol. 13, Art. no. 14045, 2023.{" "}
      <Ext href="https://doi.org/10.1038/s41598-023-41032-5">
        doi:10.1038/s41598-023-41032-5
      </Ext>
    </>,
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased selection:bg-blue-100">
      {/* Announcement bar */}
      <div className="bg-blue-950 px-4 py-2 text-center text-xs leading-relaxed text-blue-100 sm:text-sm">
        Academic Research Resources, AI in Research and Publishing Insights
      </div>

      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="ScholarGrid logo"
              width={40}
              height={40}
              priority
              className="h-9 w-9 object-contain"
            />
            <span className="font-serif text-xl font-bold tracking-tight text-slate-950">
              ScholarGrid
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <Link href="/blog" className="font-semibold text-blue-800 transition hover:text-blue-950">
              Knowledge Library
            </Link>
            <Link href="/#coverage" className="transition hover:text-blue-800">Coverage</Link>
            <Link href="/#topics" className="transition hover:text-blue-800">Topics</Link>
            <Link href="/#faq" className="transition hover:text-blue-800">FAQ</Link>
          </div>

          <details className="group md:hidden">
            <summary
              aria-label="Toggle navigation"
              className="flex cursor-pointer list-none items-center rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-50 [&::-webkit-details-marker]:hidden"
            >
              <Menu size={20} className="group-open:hidden" />
              <X size={20} className="hidden group-open:block" />
            </summary>
            <div className="absolute left-0 right-0 top-full border-t border-slate-200 bg-white px-6 py-4 shadow-sm">
              <div className="flex flex-col gap-4 text-sm font-medium text-slate-700">
                <Link href="/">Home</Link>
                <Link href="/#services">Services</Link>
                <Link href="/#process">How it works</Link>
                <Link href="/#insights">Insights</Link>
                <Link href="/blog">Knowledge Library</Link>
              </div>
            </div>
          </details>
        </div>
      </nav>

      <main>
        {/* Article header */}
        <header className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
          <div className="mx-auto max-w-5xl px-6 pb-10 pt-9 sm:pb-12 sm:pt-12">
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex flex-wrap items-center gap-2 text-sm"
            >
              <Link href="/" className="font-medium text-slate-500 transition hover:text-blue-800">
                Home
              </Link>
              <ChevronRight size={14} className="text-slate-400" aria-hidden="true" />
              <Link href="/blog" className="font-medium text-slate-500 transition hover:text-blue-800">
                Knowledge Library
              </Link>
              <ChevronRight size={14} className="text-slate-400" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-blue-800">
                AI in Research
              </span>
            </nav>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-900">
                AI in Research
              </span>

              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-02">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock size={14} aria-hidden="true" />
                14 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight text-slate-950 sm:text-4xl lg:text-[44px]">
              Beyond ChatGPT: How to Write an AI-Assisted Literature Review
              That Survives Q1 Peer Review
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              A peer-review perspective for PhD researchers, postdocs and
              university faculty: why unaided language-model output fails
              Q1 screening, and a five-step Human-in-the-Loop protocol that
              keeps every claim traceable to a verified source.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white">
                  <Image
                    src="/logo.png"
                    alt="ScholarGrid Research Team"
                    width={40}
                    height={40}
                    className="h-full w-full object-contain p-1"
                  />
                </div>

                <div>
                 <Link
  href="/about-us"
  className="text-sm font-bold text-slate-950 transition hover:text-blue-800"
>
  ScholarGrid Research Team
</Link>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Literature Review and Research Integrity
                  </p>
                </div>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-blue-900 transition hover:border-blue-800 hover:bg-blue-50"
              >
                <BookOpen size={15} aria-hidden="true" />
                All Articles
              </Link>
            </div>
          </div>
        </header>

        {/* Article layout */}
        <div
          id="article-content"
          className="mx-auto grid max-w-7xl gap-9 px-5 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-12 lg:py-12"
        >
          {/* Article body */}
          <article className="min-w-0">
            {/* Executive summary */}
            <section
              id="introduction"
              aria-labelledby="introduction-heading"
              className="mb-7 scroll-mt-28"
            >
              <h2
                id="introduction-heading"
                className="mb-3 font-serif text-2xl font-bold text-slate-950 sm:text-[28px]"
              >
                Executive Summary
              </h2>
              <div className="rounded-r-lg border-l-[3px] border-blue-800 bg-slate-50 px-5 py-5 sm:px-6">
                <p className="text-[15px] leading-[1.85] text-slate-700 sm:text-base">
                  Large language models can draft fluent prose in seconds. A
                  Q1 literature review is judged on{" "}
                  <strong>
                    traceability, methodological transparency and critical
                    synthesis
                  </strong>
                  , and fluent prose does not supply those. Unaided LLM
                  output typically fails on four counts: it contains
                  citations that cannot be verified, it summarises without
                  critiquing, it cannot reproduce its own search, and it
                  ignores reporting standards such as PRISMA 2020.
                </p>
              </div>
            </section>

            <p className={`${P} mb-4`}>
              This article sets out a five-step{" "}
              <strong>Human-in-the-Loop Protocol</strong>. It assigns
              retrieval, extraction and drafting support to AI, and keeps
              search design, verification, epistemic judgment and
              accountability with the researcher. The goal is a review that
              survives desk-level screening and peer review, with every claim
              traceable to a verified source. If you are new to the
              underlying method, start with our{" "}
              <Int href="/blog/systematic-literature-review-guide">
                systematic literature review guide
              </Int>
              ; for what happens after submission, see{" "}
              <Int href="/blog/paper-rejection-reasons">
                why journals reject papers
              </Int>
              .
            </p>

            <Callout title="Editorial note on the “80%” figure">
              The headline number sometimes quoted for how often unaided AI
              reviews fail at the screening stage is a rhetorical estimate.
              No published audit measures it. The mechanisms below are well
              documented, but treat the exact percentage as illustrative.
            </Callout>

            {/* Illusion of efficiency */}
            <SectionHeading id="illusion">
              The Illusion of Efficiency: Why Standard LLMs Fail at Academic
              Synthesis
            </SectionHeading>

            <p className={`${P} mt-4`}>
              The appeal of a general-purpose chatbot is obvious: a prompt
              such as “write a literature review on X” returns structured,
              grammatical, confident text within a minute. Efficiency is
              measured here by the wrong variable. A literature review is not
              an essay about a topic. It is an <strong>auditable argument</strong>{" "}
              about the state of evidence, and an editor must be able to
              check every step. A system trained to produce plausible
              continuations of text is optimised for plausibility. It is not
              optimised for provenance.
            </p>

            <p className={`${P} mt-3`}>
              Tranfield, Denyer and Smart (2003) argued that review methods
              should be explicit and reproducible so that the researcher’s
              selection and judgment can be scrutinised <Cite n={6} />.
              Snyder (2019) shows that even the more flexible review types,
              such as semi-systematic and integrative reviews, require a
              defensible rationale for what was included and why{" "}
              <Cite n={5} />. A chatbot has no stable corpus, no logged
              queries and no inclusion criteria. At best it offers a blend of
              its training data, which neither you nor the editor can
              inspect.
            </p>

            <SubHeading id="hallucinations">
              Hallucinations, Phantom Citations, and the Risk of Retraction
            </SubHeading>
            <p className={`${P} mt-3`}>
              The most visible failure is the fabricated reference. Ji et al.
              (2023) survey hallucination in natural language generation and
              distinguish content that contradicts a source from content that
              cannot be verified against any source <Cite n={1} />. Phantom
              citations belong to the second category. They look real because
              the model reproduces the surface structure of bibliographic
              records (plausible surnames, journal names, years and volume
              numbers) without access to the underlying work.
            </p>

            <p className={`${P} mt-3`}>
              The best-known empirical test is that of Walters and Wilder
              (2023), who prompted ChatGPT-3.5 and GPT-4 to write short
              literature reviews on 42 multidisciplinary topics and checked
              all 636 resulting citations against scholarly databases{" "}
              <Cite n={7} />. They found that 55% of the GPT-3.5 citations
              and 18% of the GPT-4 citations were fabricated. They also found
              substantive errors in 43% of the real GPT-3.5 citations and 24%
              of the real GPT-4 citations. Newer models and
              retrieval-augmented tools may perform differently, so these
              figures are a floor for caution rather than a current
              benchmark. They show that a bibliography which looks clean can
              still contain non-existent or misdescribed sources.
            </p>

            <p className={`${P} mt-3`}>
              For a scholar the consequence is not merely embarrassment. An
              invented or misattributed reference in a submitted manuscript
              is a research integrity problem. Journals investigate such
              cases, and corrections or retractions attach permanently to the
              author record (the{" "}
              <Ext href="https://retractionwatch.com/">Retraction Watch</Ext>{" "}
              blog tracks how visible these cases become). Because the author
              is accountable for every reference, “the AI produced it” is no
              defence.
            </p>

            <BoxList
              tone="flag"
              title="Reviewer Red Flags: Citation Integrity"
              items={[
                "DOIs that resolve to a different article, or to nothing.",
                "Correct journal and year, but a title or author list that matches no indexed record.",
                "Citations that attribute a precise finding (an effect size or a percentage) to a paper that does not contain it.",
                "A reference list with uniform formatting but no DOIs, which is typical of model-reconstructed entries.",
              ]}
            />

            <SubHeading id="synthesis">
              Surface-Level Summarization vs. Critical Epistemological Analysis
            </SubHeading>
            <p className={`${P} mt-3`}>
              Even when every citation is real, a second failure remains. LLM
              output tends toward <strong>aggregative summary</strong>:
              “Smith (2020) found X; Jones (2021) found Y; Lee (2022) argued
              Z.” Q1 reviewers expect <strong>analytical synthesis</strong>.
              That means explaining why Smith and Jones disagree, which
              methodological assumptions drive the difference, which theories
              remain untested and what the accumulated evidence does and does
              not license.
            </p>

            <p className={`${P} mt-3`}>
              Sandberg and Alvesson (2011) reviewed 52 articles and found
              that the dominant way researchers construct questions from
              literature is <em>gap-spotting</em>, which is identifying what
              has not yet been studied <Cite n={4} />. They argued this tends
              to reinforce the assumptions already in the field and rarely
              challenges them. An LLM reproduces that tendency at scale.
              Trained on the average of existing writing, it recombines
              consensus framings and so struggles to{" "}
              <strong>problematize</strong> them. It will tell you what the
              literature says, but it will not tell you what the literature
              takes for granted. The latter is the contribution that
              distinguishes a publishable review from a competent summary.
              Our guide on how to{" "}
              <Int href="/blog/identify-a-real-research-gap">
                identify a real research gap
              </Int>{" "}
              shows how to apply both approaches in practice.
            </p>

            {/* Desk rejection */}
            <SectionHeading id="desk-rejection">
              Anatomy of a Q1 Desk Rejection: What Peer Reviewers Catch
              Instantly
            </SectionHeading>

            <p className={`${P} mt-4`}>
              Editors at selective journals screen submissions quickly, and
              review papers are screened especially hard because the genre is
              crowded. Desk rejection rarely rests on a single factual error.
              It rests on signals that the author has not done, or cannot
              demonstrate, the work of a review. Two signals recur.
            </p>

            <SubHeading>
              Lack of Methodological Transparency in Search Strings
            </SubHeading>
            <p className={`${P} mt-3`}>
              A credible review states where it searched, when, with exactly
              which strings and with what limits. This is the minimum
              condition for reproducibility. The{" "}
              <Ext href="https://www.prisma-statement.org/">PRISMA-S</Ext>{" "}
              extension (Rethlefsen et al., 2021) exists specifically because
              search reporting in published reviews was often too incomplete
              to repeat <Cite n={3} />. It provides a checklist covering
              databases, full search strategies, filters, date limits and
              supplementary methods.
            </p>
            <p className={`${P} mt-3`}>
              AI-written reviews typically fail this test completely. A
              chatbot cannot tell you which database it “searched,” because
              it did not search one. If the methods section says “a
              comprehensive literature search was conducted” and then
              provides no strings, no dates and no counts, a reviewer
              concludes that the corpus is either selectively assembled or
              invented.
            </p>

            <BoxList
              tone="flag"
              title="Reviewer Red Flags: Search Methodology"
              items={[
                "No named databases, or only a general web search engine.",
                "No Boolean strings or no search date.",
                "No inclusion and exclusion criteria stated before screening.",
                "A claimed “systematic” review with no screening counts.",
              ]}
            />

            <SubHeading>
              Absence of Literature Extraction Matrices and PRISMA Compliance
            </SubHeading>
            <p className={`${P} mt-3`}>
              The second signal is the absence of structured extraction. The{" "}
              <Ext href="https://www.prisma-statement.org/">
                PRISMA 2020 statement
              </Ext>{" "}
              (Page et al., 2021) specifies a reporting checklist and a flow
              diagram that records the number of records identified,
              screened, excluded and included <Cite n={2} />. These apply
              formally to systematic reviews, but the underlying discipline
              of documenting selection and extraction is expected of rigorous
              reviews generally, and reviewers increasingly look for it.
            </p>
            <p className={`${P} mt-3`}>
              A <strong>literature extraction matrix</strong> (a table with
              one row per study and fixed columns for design, sample,
              setting, measures, findings and limitations) is the evidence
              that synthesis rests on data rather than impression.
              LLM-generated reviews almost never have one, because the model
              writes narrative directly without building the intermediate
              structure. Without the matrix, no one, including the author,
              can verify that a statement such as “most studies report a
              positive effect” is true.
            </p>

            {/* Protocol */}
            <SectionHeading id="protocol">
              The Human-in-the-Loop Protocol: A 5-Step Framework to
              Publish-Ready Reviews
            </SectionHeading>

            <p className={`${P} mt-4`}>
              The protocol below treats AI as an accelerator at specific,
              verifiable steps and never as an authority. At each stage the
              researcher owns the decision and can document it. Steps 4 and 5
              are described briefly after the first three, which carry most
              of the methodological weight.
            </p>

            <SubHeading>Step 1: Algorithmic search query construction</SubHeading>
            <p className={`${P} mt-3`}>
              Begin with a framed question and a concept map, not a prompt
              for prose. Identify two to four core concepts and list
              synonyms, spelling variants and controlled vocabulary terms for
              each. An LLM is useful here as a{" "}
              <strong>brainstorming partner</strong>: ask it for alternative
              terminology, related constructs and adjacent-field vocabulary.
              Then treat its suggestions as hypotheses to test in the
              databases, not as results.
            </p>
            <p className={`${P} mt-3`}>
              Build the final strings yourself using Boolean operators,
              phrase searching and truncation. Run them in at least two or
              three databases appropriate to your field, such as{" "}
              <Ext href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</Ext>,{" "}
              <Ext href="https://www.scopus.com/">Scopus</Ext> or{" "}
              <Ext href="https://scholar.google.com/">Google Scholar</Ext>,
              and log each query verbatim with the date, database, filters
              and number of results. Retain these logs, since they feed
              directly into the methods section and into the PRISMA-S
              checklist. Searching forward and backward through citations of
              key papers completes the retrieval and catches work that
              keyword searches miss. A reference manager makes the record
              much easier to keep; see our guide to{" "}
              <Int href="/blog/organize-research-papers-and-notes">
                organizing research papers and notes
              </Int>
              .
            </p>

            <SubHeading>
              Step 2: Automated extraction with manual epistemic verification
            </SubHeading>
            <p className={`${P} mt-3`}>
              Once you have a screened corpus of real, retrieved papers, AI
              assistance becomes more defensible. You can supply the full
              text of a paper you possess and ask the tool to populate
              extraction fields such as sample size, design, instruments and
              reported effect. This reduces clerical load. It does not remove
              your responsibility. Models misread tables, conflate findings
              from different samples and occasionally supply a value that is
              not in the text at all.
            </p>
            <p className={`${P} mt-3`}>
              Adopt a <strong>verification rule</strong>: every extracted
              value that will appear in the review is checked against the
              source document by a human, with the page or table reference
              recorded in the matrix. For high-stakes fields such as effect
              sizes, sample sizes and the direction of findings, the check is
              non-negotiable. A practical safeguard is to have the tool
              return the supporting sentence from the paper alongside each
              value, so that verification takes seconds rather than minutes.
            </p>

            <BoxList
              tone="tip"
              title="Pro-Tips for PhD Scholars"
              items={[
                <>
                  Give the model only documents you have retrieved yourself,
                  and instruct it to answer <em>only</em> from the supplied
                  text.
                </>,
                "Require a quoted source sentence and page reference for every extracted field.",
                "Spot-check a random 20% of extractions in full, and check 100% of the values that carry your argument.",
                "Never let the tool generate a reference. Insert every citation from your reference manager, using the DOI.",
              ]}
            />

            <SubHeading>
              Step 3: Mapping the epistemological landscape (clustering gaps)
            </SubHeading>
            <p className={`${P} mt-3`}>
              With a verified matrix, you can analyse patterns across
              studies. Read it by column to find concentration, for example
              the same population, country or method dominating. Read it by
              row to find conflict, where studies of similar design report
              opposite results. Look for blank and weak cells where a
              question has not been asked or has been answered poorly.
              Clustering tools and bibliometric maps can support this by
              showing how topics group, but they show structure and not
              quality, so interpretation remains yours.
            </p>
            <p className={`${P} mt-3`}>
              This step is where the review’s intellectual contribution is
              made. Ask what assumptions the clusters share and whether those
              assumptions are justified. That is the problematizing move
              Sandberg and Alvesson (2011) describe <Cite n={4} />, and no
              tool will perform it for you. The output is a defensible
              research gap or a defensible reframing of the field, expressed
              in your own argument.
            </p>

            <SubHeading>Steps 4 and 5: Draft from the matrix, then audit</SubHeading>
            <p className={`${P} mt-3`}>
              In <strong>Step 4</strong>, you draft the narrative from the
              matrix, organised by theme or argument rather than by author,
              and AI may assist with language editing, never with the claims
              or the citations. In <strong>Step 5</strong>, you audit the
              finished manuscript. Every reference is resolved through its
              DOI (the{" "}
              <Ext href="https://search.crossref.org/">Crossref search</Ext>{" "}
              page is a quick way to check a record), every statistic is
              traced to the matrix, the PRISMA flow counts match the text,
              and the manuscript includes an AI-use disclosure that follows
              the target journal’s current policy.
            </p>

            {/* Matrix */}
            <SectionHeading id="matrix">
              Q1 Literature Review Matrix
            </SectionHeading>

            <p className={`${P} mt-4`}>
              Table 1 compares standard AI output with what a Q1 journal
              expects, and shows the human-in-the-loop fix for each
              criterion.
            </p>

            <DataTable
              caption="Comparative matrix: standard AI output versus Q1 journal standards"
              headers={[
                "Evaluation criteria",
                "Raw ChatGPT output",
                "Q1 journal expectation",
                "Human-in-the-loop fix",
              ]}
              rows={comparison}
              minWidthClass="min-w-[1000px]"
              note="Table 1. Comparative matrix: standard AI output vs. Q1 journal standards."
            />

            {/* Architecture */}
            <SectionHeading id="architecture">
              The Hybrid AI-Academic Workflow Architecture
            </SectionHeading>

            <p className={`${P} mt-4`}>
              Fig. 1 shows the <strong>Q1 Literature Review Pipeline</strong>.
              Teal boxes mark steps where a researcher decision is mandatory,
              amber boxes mark AI-assisted steps and navy boxes mark
              procedural or record-keeping steps. The red arrow shows the
              verification loop: any extracted value that fails the check
              returns to extraction.
            </p>

            <ArticleFigure
              src="/blogs/fig75.png"
              alt="Flowchart of the Q1 literature review pipeline with mandatory human decision points, AI-assisted steps and a verification loop"
              caption="Fig. 1. The Q1 literature review pipeline: a hybrid AI-academic workflow with mandatory human decision points."
            />

            <p className={P}>
              Two features make this architecture robust. First, the AI never
              sits at a point where it can introduce an unverified claim into
              the manuscript, because everything it produces passes through a
              verification gate. Second, the intermediate artifacts (search
              logs, screening counts and the extraction matrix) are exactly
              the documents a reviewer would ask for, so they are produced as
              a by-product of the workflow rather than reconstructed after
              the fact.
            </p>

            {/* Guidelines */}
            <SectionHeading id="guidelines">
              Strategic Guidelines for Research Scholars and Editorial Boards
            </SectionHeading>

            <SubHeading>For scholars</SubHeading>
            <p className={`${P} mt-3`}>
              Start from the principle that you are accountable for every
              sentence and every reference, regardless of who or what drafted
              it. Use AI for tasks where errors are cheap to detect:
              vocabulary expansion, language polishing, structure suggestions
              and first-pass extraction from documents you hold. Avoid it for
              tasks where errors are expensive and hard to detect: generating
              citations, stating findings from memory and judging the
              significance of a gap. Keep your search logs, screening counts
              and matrix as permanent project records.
            </p>
            <p className={`${P} mt-3`}>
              Check the target journal’s current policy on AI use before
              submission, since publishers differ and their rules continue to
              evolve. The{" "}
              <Ext href="https://publicationethics.org/">
                Committee on Publication Ethics (COPE)
              </Ext>{" "}
              and the{" "}
              <Ext href="https://www.icmje.org/recommendations/">
                ICMJE Recommendations
              </Ext>{" "}
              are good starting points for current expectations on authorship
              and AI tools. Disclose tool use accurately and specifically
              instead of vaguely. For the formal side of submission, see our{" "}
              <Int href="/blog/formatting-guide">
                manuscript formatting guide
              </Int>{" "}
              and the blueprint for a{" "}
              <Int href="/blog/q1-research-paper-structure">
                Q1 research paper
              </Int>
              .
            </p>

            <BoxList
              tone="tip"
              title="Pro-Tips for PhD Scholars"
              items={[
                <>
                  Write the methods section <em>first</em>, from your logs,
                  and let it constrain what the narrative may claim.
                </>,
                "Ask a colleague to attempt to reproduce your search from the methods text alone. If they cannot, a reviewer will not be able to either.",
                "Treat any claim you cannot trace to a matrix row as a draft assertion that needs deleting or sourcing.",
              ]}
            />

            <SubHeading>For editorial boards</SubHeading>
            <p className={`${P} mt-3`}>
              Screening can focus on verifiable markers instead of attempting
              to detect AI-generated prose, which is unreliable. Useful
              requirements include a mandatory search-strategy appendix, a
              completed PRISMA or PRISMA-S checklist where appropriate,
              deposit of the extraction matrix as supplementary material and
              an automated DOI-resolution check on submitted reference lists.
              These requirements raise the quality of all reviews, whether or
              not AI was used, and they penalise only the absence of rigor.
            </p>

            <BoxList
              tone="flag"
              title="Reviewer Red Flags: Editorial Screening Summary"
              items={[
                "Unresolvable or mismatched references.",
                "A methods section that cannot be reproduced.",
                "No extraction matrix or screening counts.",
                "Uniformly descriptive prose with no stated critique, conflict analysis or argument of the author’s own.",
              ]}
            />

            {/* FAQ */}
            <SectionHeading id="faq">
              Frequently Asked Questions About AI Literature Reviews
            </SectionHeading>

            <div className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
              {faqs.map((faq, index) => (
                <details
                  key={faq.q}
                  className="group bg-white open:bg-slate-50"
                  {...(index === 0 ? { open: true } : {})}
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-left [&::-webkit-details-marker]:hidden">
                    <h3 className="font-serif text-base font-bold leading-snug text-slate-950">
                      {faq.q}
                    </h3>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-blue-800 transition group-open:rotate-180"
                    />
                  </summary>
                  <p className="px-5 pb-5 text-[15px] leading-[1.8] text-slate-700">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>

            <p className={`${P} mt-4`}>
              Continue with the rest of the series: how to{" "}
              <Int href="/blog/identify-a-real-research-gap">
                identify a research gap
              </Int>
              , how to{" "}
              <Int href="/blog/organize-research-papers-and-notes">
                organize your papers and notes
              </Int>
              , or browse the{" "}
              <Int href="/blog">ScholarGrid Knowledge Library</Int>.
            </p>

            {/* Conclusion + CTA */}
            <section
              id="conclusion"
              aria-labelledby="conclusion-heading"
              className="mt-10 scroll-mt-28 border-t border-slate-200 pt-7"
            >
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-800">
                ScholarGrid Research Library
              </p>
              <h2
                id="conclusion-heading"
                className="mt-2 font-serif text-2xl font-bold text-slate-950 sm:text-[28px]"
              >
                Conclusion: AI Is an Assistant, Not an Authority
              </h2>
              <p className={`${P} mt-3`}>
                The central lesson is that AI does not cause rejection by
                being used. Rejection follows when use replaces the
                procedures that give a review its authority. Researchers who
                treat the model as a fast but fallible assistant, and who
                build the audit trail that a reviewer expects, can gain real
                speed without giving up rigor.
              </p>

              <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/60 p-6">
                <p className="font-serif text-lg font-bold text-blue-950">
                  Need help with a publication-ready literature review?
                </p>
                <p className="mt-2 text-sm leading-[1.8] text-slate-700">
                  ScholarGrid supports researchers with literature review,
                  manuscript preparation, and journal submission. Explore our
                  academic services or continue learning in the Knowledge
                  Library.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <Link
                    href="/#services"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                  >
                    Explore ScholarGrid Services
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-blue-950"
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    Back to Knowledge Library
                  </Link>
                </div>
              </div>
            </section>

            {/* References */}
            <section
              id="references"
              aria-labelledby="references-heading"
              className="mt-12 scroll-mt-28 border-t border-slate-200 pt-8"
            >
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-800">
                Further Reading
              </p>

              <h2
                id="references-heading"
                className="font-serif text-2xl font-bold text-slate-950 sm:text-3xl"
              >
                References
              </h2>

              <ol className="mt-5 list-decimal space-y-3 pl-5 text-[13px] leading-[1.8] text-slate-600 sm:text-sm">
                {referenceList.map((reference, index) => (
                  <li key={index} id={`ref${index + 1}`} className="scroll-mt-28 pl-1">
                    {reference}
                  </li>
                ))}
              </ol>

              <p className="mt-5 text-xs italic leading-relaxed text-slate-500">
                Journal AI-use policies change, so check each target
                journal’s current author guidelines before submission. The
                figure and table were prepared by the author for this
                article.
              </p>
            </section>
          </article>

          {/* Desktop sidebar */}
          <aside className="hidden lg:block" aria-label="Article sidebar">
            <div className="sticky top-24 space-y-5">
              {/* Table of contents */}
              <nav
                aria-label="Table of contents"
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <List size={17} className="text-blue-800" aria-hidden="true" />
                  <p className="font-serif text-base font-bold text-slate-950">
                    In This Article
                  </p>
                </div>

                <div className="mt-3 space-y-0.5">
                  {contents.map((item, index) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="group flex items-start gap-2 rounded-md px-2 py-2 text-[12px] leading-relaxed text-slate-600 transition hover:bg-blue-50 hover:text-blue-900"
                    >
                      <span className="mt-0.5 text-[10px] font-bold text-slate-400 group-hover:text-blue-800">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="flex-1">{item.title}</span>

                      <ChevronRight
                        size={12}
                        aria-hidden="true"
                        className="mt-1 shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  ))}
                </div>
              </nav>

              {/* Knowledge library card */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-900">
                  <BookOpen size={19} aria-hidden="true" />
                </div>

                <p className="font-serif text-lg font-bold text-slate-950">
                  Explore More Research Guides
                </p>

                <p className="mt-2 text-[13px] leading-[1.8] text-slate-600">
                  Discover practical resources on academic writing,
                  literature reviews, research methodology, and scholarly
                  publishing.
                </p>

                <Link
                  href="/blog"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-blue-950"
                >
                  Browse All Articles
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              {/* Homepage link */}
              <Link
                href="/"
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-800 hover:text-blue-900"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Back to Homepage
              </Link>
            </div>
          </aside>
        </div>

        {/* Related reading section */}
        <section
          aria-labelledby="related-heading"
          className="border-t border-slate-200 bg-slate-50"
        >
          <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-800">
                  Continue Exploring
                </p>
                <h2
                  id="related-heading"
                  className="mt-2 font-serif text-2xl font-bold text-slate-950"
                >
                  Related Research Guides from ScholarGrid
                </h2>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-blue-950"
              >
                View All Articles
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-800 hover:shadow-sm"
                >
                  <h3 className="font-serif text-base font-bold leading-snug text-slate-950 group-hover:text-blue-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-slate-600">
                    {item.text}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800">
                    Read guide
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="ScholarGrid logo"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />

              <span className="font-serif text-xl font-bold text-white">
                ScholarGrid
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-[13px] leading-[1.8]">
              An academic knowledge platform sharing practical research
              resources, scholarly writing guidance, and publishing
              insights for researchers across disciplines.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Explore ScholarGrid">
            <p className="text-sm font-semibold text-white">Explore ScholarGrid</p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li><Link href="/" className="transition hover:text-white">Home</Link></li>
              <li><Link href="/#services" className="transition hover:text-white">Academic Services</Link></li>
              <li><Link href="/#process" className="transition hover:text-white">How It Works</Link></li>
              <li><Link href="/#faq" className="transition hover:text-white">Frequently Asked Questions</Link></li>
            </ul>
          </nav>

          {/* Article links */}
          <nav aria-label="Research resources">
            <p className="text-sm font-semibold text-white">Research Resources</p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li><Link href="/blog/ai-literature-review-q1-rejection" className="transition hover:text-white">AI Literature Reviews for Q1</Link></li>
              <li><Link href="/blog/identify-a-real-research-gap" className="transition hover:text-white">Identify a Research Gap</Link></li>
              <li><Link href="/blog/organize-research-papers-and-notes" className="transition hover:text-white">Organize Papers and Notes</Link></li>
              <li><Link href="/blog/systematic-literature-review-guide" className="transition hover:text-white">Literature Review Guide</Link></li>
              <li><Link href="/blog/q1-research-paper-structure" className="transition hover:text-white">Q1 Research Paper Structure</Link></li>
              <li><Link href="/blog/paper-rejection-reasons" className="transition hover:text-white">Journal Rejection Guide</Link></li>
              <li><Link href="/blog" className="transition hover:text-white">All Articles</Link></li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-slate-800 px-6 py-5 text-center text-xs leading-relaxed text-slate-500">
          © 2026 ScholarGrid. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleBody />
    </>
  );
}