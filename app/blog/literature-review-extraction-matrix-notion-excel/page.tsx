import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  List,
  Download,
  Lightbulb,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* SEO: metadata, FAQs and structured data                             */
/* ------------------------------------------------------------------ */

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://scholargrid.org"
).replace(/\/$/, "");

const SLUG = "/blog/literature-review-extraction-matrix-notion-excel";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const TITLE =
  "How to Build a Literature Review Extraction Matrix in Notion and Excel (Free Template)";
const DESCRIPTION =
  "Design a literature review extraction matrix with the right columns, build it in Notion or Excel, avoid mistakes, and start from a free CSV template.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "literature review extraction matrix",
    "literature review matrix template",
    "Notion literature review",
    "Excel literature review template",
    "systematic review data extraction",
    "research paper tracking spreadsheet",
    "literature matrix columns",
    "organize literature review",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "ScholarGrid",
    title: `${TITLE} | ScholarGrid`,
    description: DESCRIPTION,
    publishedTime: "2026-12-03T00:00:00Z",
    modifiedTime: "2026-12-03T00:00:00Z",
    authors: ["ScholarGrid Research Team"],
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
    q: "What is a literature review extraction matrix?",
    a: "It is a table with one row per paper and one column per detail you need from every paper, filled in consistently. Reading notes hold what you find interesting; the matrix holds what you need to compare, sort, filter or count.",
  },
  {
    q: "How many columns should the matrix have?",
    a: "The template in this guide has about twenty columns in five groups, and that is a maximum rather than a target. Start from your review question, keep only columns you will later sort, filter or count by, and test the design on a pilot batch of five deliberately different papers before extracting everything.",
  },
  {
    q: "Should I use Notion or Excel?",
    a: "Notion suits the reading stage because each paper is a page with room for notes, excerpts and links. Excel suits the comparison stage because it handles wide tables, counting and PivotTables well. Many researchers extract in Notion and analyse an export in Excel, as long as one of the two is declared the source of truth.",
  },
  {
    q: "Why write “not reported” instead of leaving a cell blank?",
    a: "A blank cell could mean you forgot or that the paper says nothing. Writing “not reported” separates the two, and the absence of details such as sample size or baseline values can itself be a finding about the study.",
  },
  {
    q: "Can I use AI to fill in the matrix?",
    a: "A language model can draft a first pass, but it can misquote a figure, attach a limitation to the wrong paper or describe a result that is not in the study. Treat the output as a timesaver and check every cell against the source PDF, using an Evidence location column to make that quick.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${PAGE_URL}#article`,
      headline: TITLE,
      description: DESCRIPTION,
      datePublished: "2026-12-03",
      dateModified: "2026-12-03",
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
          name: "Literature Review Extraction Matrix",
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
/* Table of contents and related guides                                */
/* ------------------------------------------------------------------ */

const contents = [
  { id: "purpose", title: "What the matrix is for" },
  { id: "design", title: "Designing the columns" },
  { id: "notion", title: "Building it in Notion" },
  { id: "excel", title: "Building it in Excel" },
  { id: "both", title: "Using both without two versions of the truth" },
  { id: "honest", title: "Filling it in honestly" },
  { id: "template", title: "The template" },
  { id: "faq", title: "FAQs" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/systematic-literature-review-guide",
    title: "Systematic Literature Review Guide",
    text: "Search protocols, PRISMA screening and evidence synthesis, step by step.",
  },
  {
    href: "/blog/best-ai-tools-for-literature-review",
    title: "Best AI Tools for Literature Review",
    text: "Tools for paper discovery, citation mapping and faster background reading.",
  },
  {
    href: "/blog/ai-in-scientific-research",
    title: "AI in Scientific Research",
    text: "Where AI helps, where it fails, and how to use it responsibly.",
  },
  {
    href: "/blog/q1-q2-manuscript-formatting-avoid-rejection",
    title: "Q1/Q2 Manuscript Formatting",
    text: "Common formatting pitfalls and how to avoid rejection.",
  },
];

/* ------------------------------------------------------------------ */
/* Template data                                                       */
/* ------------------------------------------------------------------ */

const CSV_HEADER =
  "Citation key,Title,Year,Venue,DOI/URL,Status,Exclusion reason,Aim,Study design,Data or sample,Main result,Evidence location,Author-stated limitations,My assessment,Reproducibility,Themes,Use in my work,Extracted on,Extracted by";

const CSV_HREF = `data:text/csv;charset=utf-8,${encodeURIComponent(
  `${CSV_HEADER}\n`
)}`;

type ColumnRow = [name: string, type: string, goesIn: string];
type ColumnGroup = { group: string; rows: ColumnRow[] };

const templateGroups: ColumnGroup[] = [
  {
    group: "Identification",
    rows: [
      ["Citation key", "Text", "Short stable key such as Author Year, matching your reference manager so rows and bibliography never drift apart."],
      ["Title", "Title / Text", "Full title as published."],
      ["Year", "Number", "Year of the version you actually read. A preprint and its journal version can differ in both year and content."],
      ["Venue", "Select / Text", "Journal, conference, or preprint server."],
      ["DOI / URL", "URL", "Your deduplication key and the way back to the source."],
    ],
  },
  {
    group: "Screening",
    rows: [
      ["Status", "Status / Select", "To screen, To read, Extracted, Excluded. Four values are enough."],
      ["Exclusion reason", "Select", "Filled only when excluded, from a fixed list (wrong population, no empirical result, duplicate, and so on)."],
    ],
  },
  {
    group: "Extraction: what the paper reports",
    rows: [
      ["Aim", "Text", "What the authors say they set out to do, in one or two sentences."],
      ["Study design / method", "Select + Text", "A category from a controlled list, plus a free-text line for the specifics."],
      ["Data or sample", "Text", "Dataset, sample size, domain, time span. Write “not reported” when it is absent."],
      ["Main result", "Text", "The result as reported, with its metric. No interpretation in this column."],
      ["Evidence location", "Text", "Page, table, or figure number for the result, so you can find it again in thirty seconds."],
      ["Author-stated limitations", "Text", "Only what the authors themselves acknowledge."],
    ],
  },
  {
    group: "Appraisal: what you think",
    rows: [
      ["My assessment", "Text", "Your critique: whether the comparison is fair, the baselines adequate, the claim supported by the evidence."],
      ["Reproducibility", "Select", "Yes / Partial / No / Unclear, based on whether code, data, and parameters are actually available."],
    ],
  },
  {
    group: "Synthesis",
    rows: [
      ["Themes", "Multi-select / Text", "Tags that map to the sections of your review. Fix the list after a pilot batch."],
      ["Use in my work", "Text", "Background, comparison baseline, method to adopt, or contradicting evidence."],
    ],
  },
  {
    group: "Process",
    rows: [
      ["Extracted on / by", "Date, Person", "Matters as soon as there is a second reader or when you revisit the matrix months later."],
    ],
  },
];

const comparison: string[][] = [
  [
    "Best stage",
    "Reading and note-taking",
    "Comparison and analysis",
  ],
  [
    "Layout",
    "Each paper is a page, so a row can hold properties plus notes, excerpts and links",
    "One paper per row in a wide table that handles filtering and cross-tabulation",
  ],
  [
    "Counting",
    "No pivot tables; counting by design and year is manual or needs an export",
    "COUNTIFS and PivotTables are routine",
  ],
  [
    "Long text",
    "Truncated in table view, so reading across papers means opening pages or stretching columns",
    "Long reading notes are tedious to write and to re-read in a cell",
  ],
  [
    "Sharing and export",
    "Multi-select values and relations export as flattened text",
    "Version control is a headache unless the file lives on a co-authoring shared drive",
  ],
];

/* ------------------------------------------------------------------ */
/* Reusable components                                                 */
/* ------------------------------------------------------------------ */

const P = "text-[15px] leading-[1.9] text-slate-700";

const linkClass =
  "font-medium text-blue-800 underline decoration-blue-300 underline-offset-2 transition hover:text-blue-950";

function Int({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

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

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[13px] text-slate-800">
      {children}
    </code>
  );
}

function Formula({ children }: { children: string }) {
  return (
    <pre className="my-3 overflow-x-auto rounded-lg bg-slate-900 px-4 py-3 text-[13px] leading-relaxed text-slate-100">
      <code>{children}</code>
    </pre>
  );
}

/** Large numbered section heading (differs from the other blogs) */
function NumberedHeading({
  id,
  num,
  children,
}: {
  id: string;
  num: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="mt-14 scroll-mt-28 border-t border-slate-200 pt-8">
      <div className="flex items-start gap-4 sm:gap-5">
        <span
          aria-hidden="true"
          className="font-serif text-4xl font-bold leading-none text-blue-200 sm:text-5xl"
        >
          {num}
        </span>
        <h2 className="pt-0.5 font-serif text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-[28px]">
          {children}
        </h2>
      </div>
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-8 flex items-center gap-2.5 font-serif text-xl font-bold text-slate-950">
      <span
        aria-hidden="true"
        className="h-5 w-1 rounded-full bg-blue-800"
      />
      {children}
    </h3>
  );
}

/** First-person experience note from the authors */
function FieldNote({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="my-7 rounded-r-xl border-l-4 border-blue-800 bg-blue-50/70 px-5 py-5 sm:px-6">
      <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-900">
        <Lightbulb size={14} aria-hidden="true" />
        {title}
      </p>
      <p className="mt-2 font-serif text-[16px] italic leading-[1.85] text-slate-800">
        {children}
      </p>
    </aside>
  );
}

function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-[15px] leading-[1.85] text-slate-700">
          <span
            aria-hidden="true"
            className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-800"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StepList({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="mt-4 space-y-3.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3.5 text-[15px] leading-[1.85] text-slate-700">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-950 text-xs font-bold text-white"
          >
            {index + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Article body                                                        */
/* ------------------------------------------------------------------ */

const referenceList: React.ReactNode[] = [
  <>
    Page, M. J., McKenzie, J. E., Bossuyt, P. M., et al. (2021). The PRISMA
    2020 statement: an updated guideline for reporting systematic reviews.{" "}
    <i>BMJ, 372</i>, n71.{" "}
    <Ext href="https://doi.org/10.1136/bmj.n71">
      https://doi.org/10.1136/bmj.n71
    </Ext>
  </>,
  <>
    Arksey, H., &amp; O’Malley, L. (2005). Scoping studies: towards a
    methodological framework.{" "}
    <i>International Journal of Social Research Methodology, 8</i>(1), 19–32.{" "}
    <Ext href="https://doi.org/10.1080/1364557032000119616">
      https://doi.org/10.1080/1364557032000119616
    </Ext>
  </>,
  <>
    Raissi, M., Perdikaris, P., &amp; Karniadakis, G. E. (2019).
    Physics-informed neural networks: A deep learning framework for solving
    forward and inverse problems involving nonlinear partial differential
    equations. <i>Journal of Computational Physics, 378</i>, 686–707.{" "}
    <Ext href="https://doi.org/10.1016/j.jcp.2018.10.045">
      https://doi.org/10.1016/j.jcp.2018.10.045
    </Ext>
  </>,
  <>
    Buscemi, N., Hartling, L., Vandermeer, B., Tjosvold, L., &amp; Klassen,
    T. P. (2006). Single data extraction generates more errors than double
    data extraction in systematic reviews.{" "}
    <i>Journal of Clinical Epidemiology, 59</i>(7), 697–703.{" "}
    <Ext href="https://doi.org/10.1016/j.jclinepi.2005.11.010">
      https://doi.org/10.1016/j.jclinepi.2005.11.010
    </Ext>
  </>,
  <>
    Ji, Z., Lee, N., Frieske, R., et al. (2023). Survey of hallucination in
    natural language generation. <i>ACM Computing Surveys, 55</i>(12).{" "}
    <Ext href="https://doi.org/10.1145/3571730">
      https://doi.org/10.1145/3571730
    </Ext>
  </>,
  <>
    Alkaissi, H., &amp; McFarlane, S. I. (2023). Artificial hallucinations in
    ChatGPT: Implications in scientific writing. <i>Cureus, 15</i>(2), e35179.{" "}
    <Ext href="https://doi.org/10.7759/cureus.35179">
      https://doi.org/10.7759/cureus.35179
    </Ext>
  </>,
];

function ArticleBody() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased selection:bg-blue-100">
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
            <Link
              href="/blog"
              className="font-semibold text-blue-800 transition hover:text-blue-950"
            >
              Knowledge Library
            </Link>
            <Link href="/#coverage" className="transition hover:text-blue-800">
              Coverage
            </Link>
            <Link href="/#topics" className="transition hover:text-blue-800">
              Topics
            </Link>
            <Link href="/#faq" className="transition hover:text-blue-800">
              FAQ
            </Link>
            <Link href="/about-us" className="transition hover:text-blue-800">
              About Us
            </Link>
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
                <Link href="/blog">Knowledge Library</Link>
                <Link href="/#coverage">Coverage</Link>
                <Link href="/#faq">FAQ</Link>
                <Link href="/about-us">About Us</Link>
              </div>
            </div>
          </details>
        </div>
      </nav>

      <main>
        {/* Dark article header */}
        <header className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
          <div className="mx-auto max-w-5xl px-6 pb-12 pt-9 sm:pb-14 sm:pt-12">
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex flex-wrap items-center gap-2 text-sm"
            >
              <Link href="/" className="font-medium text-blue-200 transition hover:text-white">
                Home
              </Link>
              <ChevronRight size={14} className="text-blue-300/60" aria-hidden="true" />
              <Link href="/blog" className="font-medium text-blue-200 transition hover:text-white">
                Knowledge Library
              </Link>
              <ChevronRight size={14} className="text-blue-300/60" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-white">
                Literature Review Workflow
              </span>
            </nav>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Literature Review Tools
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Research Workflow
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-03">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Clock size={14} aria-hidden="true" />
                12 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              How to Build a Literature Review Extraction Matrix in Notion
              and Excel (Free Template)
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-blue-100/90 sm:text-lg sm:leading-8">
              One row per paper, one column per comparable detail. A practical
              guide to designing the columns, building the matrix in Notion
              or Excel, and filling it in honestly, with a free CSV template.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white">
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
                    className="text-sm font-bold text-white hover:underline"
                  >
                    ScholarGrid Research Team
                  </Link>
                  <p className="mt-0.5 text-xs text-blue-200">
                    Research Methods
                  </p>
                </div>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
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
          <article className="min-w-0">
            {/* Key takeaways */}
            <section
              aria-labelledby="takeaways-heading"
              className="mb-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
            >
              <h2
                id="takeaways-heading"
                className="font-serif text-lg font-bold text-slate-950"
              >
                Key takeaways
              </h2>
              <BulletList
                items={[
                  <>
                    A matrix holds what you need to <strong>compare</strong>,
                    while reading notes hold what you find{" "}
                    <em>interesting</em>.
                  </>,
                  <>
                    Design the columns from your <strong>review question</strong>,
                    then test them on a pilot batch of five different papers.
                  </>,
                  <>
                    Notion is good for reading, Excel is good for analysis, and
                    only one of them should be the{" "}
                    <strong>source of truth</strong>.
                  </>,
                ]}
              />
            </section>

            {/* Introduction */}
            <p className={P}>
              By the time you have read sixty or seventy papers for a
              literature review, memory can no longer be trusted. You can
              recall that one study used a different dataset, another
              obtained an unusually small error, and a third contradicted the
              rest, but not which studies they were without re-opening the
              PDFs. The usual solution is to keep writing notes in one big
              file. That works until you need to compare, and most of a
              literature review is comparison. While reviewing 65 groundwater
              forecasting articles, for example, some studies used
              precipitation while others added soil moisture or
              satellite-based observations. When you compare prediction
              accuracy across studies, nuances like these are easily
              forgotten, and it becomes hard to choose the article that
              really supports your argument.
            </p>

            <p className={`${P} mt-4`}>
              The fix is an <strong>extraction matrix</strong>: one row per
              paper and one column per detail you need from every paper,
              filled in consistently. This article explains how to design
              one, how to build it in Notion or Excel, where each tool falls
              short, and gives you a copyable set of columns as a starting
              template.
            </p>

            {/* 01 */}
            <NumberedHeading id="purpose" num="01">
              What the matrix is for
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              What you find interesting goes into reading notes; what you
              need to compare goes into a matrix. The distinction matters
              because interesting and comparable are almost never the same
              thing. An article might impress you because its argument was
              neat, and you may still be none the wiser about the sample it
              used or the way its error was estimated.
            </p>

            <p className={`${P} mt-4`}>
              The practical test for any column is whether you will want to
              sort, filter, or count by it later. If you will never ask “show
              me all papers that used observational data”, the column does
              not belong in the matrix; it belongs in your notes. Matrices
              that fail usually fail by becoming too wide, with thirty
              columns that are half filled and then abandoned by paper
              twenty.
            </p>

            <p className={`${P} mt-4`}>
              In a formal systematic review the matrix is only one element.
              The protocol, search documentation, and screening log should
              meet a reporting standard such as PRISMA 2020{" "}
              <Cite n={1} />, and your discipline may have its own standards
              for extraction forms. Our{" "}
              <Int href="/blog/systematic-literature-review-guide">
                systematic literature review guide
              </Int>{" "}
              covers that wider process. The advice here suits narrative and
              scoping reviews <Cite n={2} />, thesis chapters, and the
              preliminary reading for a grant or paper, and it can serve as
              the extraction sheet inside a systematic review.
            </p>

            <FieldNote title="Field note: heat transfer in nanofluids">
              Trying to capture everything in a comparison matrix can be more
              trouble than it is worth. When reviewing studies on heat
              transfer in nanofluids, noting the fluid model, nanoparticle
              volume fraction, geometry, solution method, and heat transfer
              results was far more useful than recording detailed
              descriptions of each study. With that information at hand it
              was easy to see which studies shared the same configuration and
              which did not. More specific notes, such as why a certain model
              was adopted, were kept separately, and that split made writing
              the review much simpler.
            </FieldNote>

            {/* 02 */}
            <NumberedHeading id="design" num="02">
              Designing the columns before you open any software
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Do not begin with a standard format. Begin with your review
              question. Write it down, then note what information from each
              article you would need in order to answer it. Those
              requirements are your columns. If the review is about a
              clinical intervention you will need population and outcome
              columns; if it is about numerical methods you will need the
              problem, the benchmark it is compared against, and the error
              norm.
            </p>

            <p className={`${P} mt-4`}>
              That last point is easiest to see with an example. Suppose you
              are comparing neural-network solvers for PDEs <Cite n={3} />.
              Two studies might both claim an “error of order 1e-3”, but if
              one reports a relative L2 error on a smooth, standard
              benchmark and the other reports a maximum pointwise error for
              a PDE with a shock, the two numbers cannot be compared
              directly. A table with only a “Main result” column would hide
              that. One with dedicated columns for the PDE, the benchmark and
              the error metric would make it obvious.
            </p>

            <p className={`${P} mt-4`}>
              The template below has about twenty columns in five groups.
              Treat it as the maximum, not the minimum. Most reviews will
              drop some columns and add a couple that suit their discipline.
            </p>

            {/* Template table */}
            <div className="my-7">
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Extraction matrix template: column, type and contents
                    </caption>
                    <thead>
                      <tr className="bg-blue-950 text-white">
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Column
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Type (Notion / Excel)
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          What goes in it
                        </th>
                      </tr>
                    </thead>
                    {templateGroups.map((group) => (
                      <tbody key={group.group}>
                        <tr className="border-y border-blue-100 bg-blue-50">
                          <th
                            colSpan={3}
                            scope="colgroup"
                            className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-900"
                          >
                            {group.group}
                          </th>
                        </tr>
                        {group.rows.map((row, rowIndex) => (
                          <tr
                            key={row[0]}
                            className={`border-b border-slate-100 align-top ${
                              rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                            }`}
                          >
                            <td className="px-4 py-3 font-semibold text-slate-900">
                              {row[0]}
                            </td>
                            <td className="px-4 py-3 text-slate-600">{row[1]}</td>
                            <td className="px-4 py-3 leading-relaxed text-slate-600">
                              {row[2]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    ))}
                  </table>
                </div>
              </div>
              <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
                Table 1. Extraction matrix template, grouped by purpose.
              </p>
            </div>

            <p className={P}>
              Two choices in this design are deliberate. First, findings and
              limitations are split into what the paper reports and what you
              think. Merging the two is the most common matrix error: when
              you return to it later, you cannot tell whether a negative
              point was yours or the authors’. Second, every field you will
              filter on (design, status, reproducibility, themes) is a pick
              list rather than open text. If one row says “RCT” and another
              says “randomised trial”, the filter silently drops half your
              evidence.
            </p>

            <p className={`${P} mt-4`}>
              Run a pilot before you commit. Extract five papers chosen
              because they differ from each other, and notice which columns
              were hard to complete or kept getting vague answers. Adjust the
              columns, then extract the rest. You can change a column after
              eighty rows of data, but it is painful, and revisiting papers
              to fill in a newly created field is the real cost.
            </p>

            {/* 03 */}
            <NumberedHeading id="notion" num="03">
              Building it in Notion
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Notion fits the reading step well. Each article is a page in a
              database, so a row can hold properties as well as a whole page
              of notes, copied excerpts and links, without being limited by a
              table format.
            </p>

            <SubHeading>Setting up the database</SubHeading>
            <StepList
              items={[
                <>
                  Create a full-page database in table view and name it{" "}
                  <strong>Papers</strong>. Rename the default title property
                  to <strong>Citation key</strong>.
                </>,
                <>
                  Add properties using the types in the template table. Status
                  uses Notion’s Status type. Study design, Reproducibility and
                  Exclusion reason are Select. Themes is Multi-select. DOI /
                  URL is URL. Year is Number. Long fields such as Main result
                  and My assessment are Text.
                </>,
                <>
                  Create a database template (the arrow beside the New button)
                  whose page body contains headings for{" "}
                  <em>Quotes with page numbers</em>, <em>Methods detail</em>{" "}
                  and <em>Questions for later</em>. Every new paper then opens
                  pre-structured.
                </>,
                <>
                  Build working views rather than one overloaded table: a{" "}
                  <strong>To extract</strong> view filtered to Status = To
                  read, a <strong>By theme</strong> view grouped by Themes, and
                  a <strong>Needs checking</strong> view, described below.
                </>,
              ]}
            />

            <SubHeading>Importing from your reference manager</SubHeading>
            <p className={`${P} mt-3`}>
              If your bibliography lives in Zotero or another reference
              manager, export a collection as CSV and upload it through
              Notion’s import, which creates a database from the file. Then
              change Year to Number and DOI to URL, and check a handful of
              rows, because failed conversions can be silently set to empty.
              The export will probably include columns you never need, such
              as the abstract or notes. Keep those in your manager.
            </p>

            <SubHeading>Catching gaps</SubHeading>
            <p className={`${P} mt-3`}>
              Add a formula property that flags unfinished extraction, for
              example <Code>{'empty(prop("Study design")) or empty(prop("Main result"))'}</Code>,
              and filter a view on it. Notion’s formula syntax has changed
              across updates, so follow the editor’s autocomplete instead of
              copying a formula from here. The idea is what matters: a
              permanent view of rows that claim to be extracted but are not.
            </p>

            <SubHeading>Where Notion struggles</SubHeading>
            <p className={`${P} mt-3`}>
              Side-by-side comparison is the weak spot. Longer text is
              truncated in table view, so reading across the main results of
              ten papers means opening ten pages or stretching the columns
              until they no longer fit on screen. There is no pivot table, so
              counting papers by design and year is manual or requires an
              export. Multi-select values and relations also export as
              flattened text, which matters if you move your data elsewhere
              later.
            </p>

            {/* 04 */}
            <NumberedHeading id="excel" num="04">
              Building it in Excel
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Excel suits the comparison phase. It handles wide tables better,
              and counting, filtering and cross-tabulating are routine.
            </p>

            <SubHeading>Setting up the sheet</SubHeading>
            <StepList
              items={[
                <>
                  Write the template headers on row 1, one paper per row.
                  Select the range and convert it to a table with{" "}
                  <Code>Ctrl+T</Code>. In Table Design, rename it{" "}
                  <strong>Papers</strong> so formulas read clearly.
                </>,
                <>
                  Freeze the first column along with the header row, so the
                  citation keys stay in view while you scroll sideways.
                </>,
                <>
                  Turn on wrap text for long columns and set column widths.
                  Otherwise content spills off screen or rows grow very tall.
                </>,
                <>
                  Make a second sheet named <strong>Lists</strong> and type in
                  the values for Status, Study design, Reproducibility and
                  Exclusion reason. Add Data Validation (a List pointing at
                  these ranges) to the matching columns. Editing the lists
                  then updates every drop-down.
                </>,
              ]}
            />

            <SubHeading>Checks worth adding</SubHeading>
            <BulletList
              items={[
                <>
                  <strong>Duplicate detection:</strong> apply conditional
                  formatting to the DOI column with a duplicate values rule,
                  because duplicates keep arriving from searches of multiple
                  databases.
                </>,
                <>
                  <strong>Gap counter:</strong> a helper column that counts
                  how many extraction fields are blank in each row (replace
                  the field names with yours), then filter it by rows whose
                  Status is Extracted.
                  <Formula>{"=COUNTBLANK(Papers[@[Aim]:[Author-stated limitations]])"}</Formula>
                </>,
                <>
                  <strong>Progress summary:</strong> on a Summary sheet, a
                  completion figure that reflects real progress.
                  <Formula>{'=COUNTIFS(Papers[Status],"Extracted")/ROWS(Papers[Status])'}</Formula>
                </>,
                <>
                  <strong>Theme counts:</strong> if you store theme tags in
                  one cell separated by semicolons, a wildcard formula counts
                  the papers carrying a theme. It also matches longer words
                  that contain the theme, so choose distinctive theme names.
                  <Formula>{'=COUNTIF(Papers[Themes],"*calibration*")'}</Formula>
                </>,
              ]}
            />

            <p className={`${P} mt-4`}>
              One of the simplest cross-tabulations is study design by
              publication year: create a PivotTable from the Papers table.
              This one step may justify the whole matrix, because it shows at
              once where the evidence is concentrated and where it is thin.
            </p>

            <SubHeading>Where Excel struggles</SubHeading>
            <p className={`${P} mt-3`}>
              Notes are the weak spot. Long reading notes are tedious to write
              in a cell and worse to re-read, and there is no convenient
              place to attach a figure or a page of pasted quotations.
              Several tags in one cell work with the wildcard trick above but
              are brittle. If more than one person edits the file, version
              control becomes a headache unless the spreadsheet sits on a
              shared drive that supports co-authoring.
            </p>

            {/* Comparison table */}
            <div className="my-7">
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Notion compared with Excel for a literature review matrix
                    </caption>
                    <thead>
                      <tr className="bg-blue-950 text-white">
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          &nbsp;
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Notion
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Excel
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparison.map((row, rowIndex) => (
                        <tr
                          key={row[0]}
                          className={`border-b border-slate-100 align-top ${
                            rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                          }`}
                        >
                          <th
                            scope="row"
                            className="px-4 py-3 font-semibold text-slate-900"
                          >
                            {row[0]}
                          </th>
                          <td className="px-4 py-3 leading-relaxed text-slate-600">
                            {row[1]}
                          </td>
                          <td className="px-4 py-3 leading-relaxed text-slate-600">
                            {row[2]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
                Table 2. Notion and Excel compared for a literature review
                matrix.
              </p>
            </div>

            {/* 05 */}
            <NumberedHeading id="both" num="05">
              Using both without creating two versions of the truth
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Many researchers end up reading in Notion and analysing in
              Excel. That works as long as one of them is declared the source
              of truth. A workable arrangement is to extract in Notion,
              export the database to CSV when a batch is finished, and do all
              comparison and counting in Excel on that export. Corrections go
              back into Notion and the export is repeated. The failure case
              is editing in both places: neither file is then authoritative,
              and reconciling them costs more than the matrix saved.
            </p>

            <p className={`${P} mt-4`}>
              If you work alone and your review covers fewer than a hundred
              articles, choosing a single tool is straightforward. Use Excel
              if your end product is a comparison table for a thesis chapter,
              and use Notion if you are in the broad reading stage and need
              room for unstructured notes.
            </p>

            {/* 06 */}
            <NumberedHeading id="honest" num="06">
              Filling it in honestly
            </NumberedHeading>

            <BulletList
              items={[
                <>
                  <strong>Extract, then interpret.</strong> Record what the
                  paper states in the “reported” columns, even if you
                  disagree, and put your disagreement in My assessment. The
                  matrix then stays useful if you, or your supervisor, are
                  ever asked what a paper actually said.
                </>,
                <>
                  <strong>Write “not reported”, never leave it blank.</strong>{" "}
                  A blank could mean you forgot or that nothing is stated. The
                  latter can be a finding in itself, because failing to report
                  something like sample size or baseline values says
                  something about the study.
                </>,
                <>
                  <strong>Always record where.</strong> Keep a page or table
                  number beside each result so you can confirm figures in
                  seconds. Otherwise every later check means re-reading the
                  paper, probably in full.
                </>,
                <>
                  <strong>Fix the vocabulary early.</strong> Finalise your
                  controlled lists and write their definitions on the Lists
                  sheet or a Notion page. Without definitions in front of you,
                  your usage will drift after a hundred papers.
                </>,
                <>
                  <strong>Use a second reader when the stakes are high.</strong>{" "}
                  For a systematic review or a funded study, ask someone else
                  to extract a batch of papers and compare the two versions{" "}
                  <Cite n={4} />. Disagreement often means your column
                  definitions need tightening.
                </>,
              ]}
            />

            <FieldNote title="What about AI help?">
              A language model can draft a studies table, but it can just as
              easily misquote a figure, assign a limitation to the wrong
              paper, or describe a result that is not in the study at all.
            </FieldNote>

            <p className={P}>
              The risk is documented <Cite n={5} />, <Cite n={6} />. If you
              use a model for a first draft, treat it as a timesaver and
              check every cell against the source PDF, ideally in a sheet
              with an Evidence location column so verification is quick. A
              falsely generated data point in the matrix is compounded when
              the narrative review cites it. For a wider look at where AI
              helps and where it fails in research, read our guide to{" "}
              <Int href="/blog/ai-in-scientific-research">
                AI in scientific research
              </Int>
              , and for tools that help you find and summarise papers before
              extraction, see the{" "}
              <Int href="/blog/best-ai-tools-for-literature-review">
                best AI tools for literature review
              </Int>
              .
            </p>

            {/* 07 */}
            <NumberedHeading id="template" num="07">
              The template
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Download the blank header row used in this article, or copy it
              below into a plain text file with a <Code>.csv</Code> extension.
              Open it in Excel or import it into Notion, then convert Year to
              a number, set the Select types as described above, and create
              your controlled lists before you start extracting.
            </p>

            <div className="my-6 overflow-hidden rounded-xl border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">
                  literature-review-extraction-matrix-template.csv
                </p>
                <a
                  href={CSV_HREF}
                  download="literature-review-extraction-matrix-template.csv"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  <Download size={15} aria-hidden="true" />
                  Download CSV
                </a>
              </div>
              <pre className="overflow-x-auto bg-slate-900 px-4 py-4 text-[13px] leading-relaxed text-slate-100">
                <code>{CSV_HEADER}</code>
              </pre>
            </div>

            <p className={P}>
              If you need extra columns, insert them between Data or sample
              and Main result so related extraction fields stay together.
              For a computational study, problem class, baseline, error
              metric and software version are probably the most valuable
              additions.
            </p>

            <p className={`${P} mt-4`}>
              Your first ten rows will show whether the design suits you far
              better than any plan could. If a column holds the same entry
              for every study, it is not helping you tell papers apart and
              you can probably delete it. And if the finished matrix ends up
              as a table in your manuscript, our guide to{" "}
              <Int href="/blog/q1-q2-manuscript-formatting-avoid-rejection">
                Q1/Q2 manuscript formatting pitfalls
              </Int>{" "}
              covers common formatting mistakes to avoid before submission.
            </p>

            {/* FAQ */}
            <NumberedHeading id="faq" num="08">
              Frequently asked questions
            </NumberedHeading>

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

            {/* Closing card */}
            <div className="mt-10 rounded-xl border border-blue-100 bg-blue-50/60 p-6">
              <p className="font-serif text-lg font-bold text-blue-950">
                Keep building your literature review workflow
              </p>
              <p className="mt-2 text-sm leading-[1.8] text-slate-700">
                A good matrix is one step in a larger process. Continue with
                the rest of the Knowledge Library for search protocols, AI
                tools, and manuscript preparation.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog/systematic-literature-review-guide"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Read the systematic review guide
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
                  <li
                    key={index}
                    id={`ref${index + 1}`}
                    className="scroll-mt-28 pl-1"
                  >
                    {reference}
                  </li>
                ))}
              </ol>
            </section>
          </article>

          {/* Desktop sidebar */}
          <aside className="hidden lg:block" aria-label="Article sidebar">
            <div className="sticky top-24 space-y-5">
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

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-900">
                  <Download size={18} aria-hidden="true" />
                </div>

                <p className="font-serif text-lg font-bold text-slate-950">
                  Free matrix template
                </p>

                <p className="mt-2 text-[13px] leading-[1.8] text-slate-600">
                  The blank header row from this guide, ready to open in Excel
                  or import into Notion.
                </p>

                <a
                  href={CSV_HREF}
                  download="literature-review-extraction-matrix-template.csv"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-blue-950"
                >
                  Download CSV
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>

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

        {/* Related reading */}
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
              A free educational publication sharing practical research
              resources, scholarly writing guidance, and publishing insights
              for researchers across disciplines.
            </p>
          </div>

          <nav aria-label="Explore ScholarGrid">
            <p className="text-sm font-semibold text-white">Explore ScholarGrid</p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li><Link href="/" className="transition hover:text-white">Home</Link></li>
              <li><Link href="/blog" className="transition hover:text-white">Knowledge Library</Link></li>
              <li><Link href="/about-us" className="transition hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="transition hover:text-white">Contact</Link></li>
              <li><Link href="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="transition hover:text-white">Terms</Link></li>
            </ul>
          </nav>

          <nav aria-label="Research resources">
            <p className="text-sm font-semibold text-white">Research Resources</p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li><Link href="/blog/literature-review-extraction-matrix" className="transition hover:text-white">Literature Review Extraction Matrix</Link></li>
              <li><Link href="/blog/systematic-literature-review-guide" className="transition hover:text-white">Systematic Literature Review Guide</Link></li>
              <li><Link href="/blog/best-ai-tools-for-literature-review" className="transition hover:text-white">AI Tools for Literature Review</Link></li>
              <li><Link href="/blog/ai-in-scientific-research" className="transition hover:text-white">AI in Scientific Research</Link></li>
              <li><Link href="/blog/q1-q2-manuscript-formatting-avoid-rejection" className="transition hover:text-white">Manuscript Formatting Guide</Link></li>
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