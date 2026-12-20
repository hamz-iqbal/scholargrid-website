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
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* SEO: metadata, FAQs and structured data                             */
/* ------------------------------------------------------------------ */

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://scholargrid.org"
).replace(/\/$/, "");

const SLUG = "/blog/compelling-cover-letter-high-impact-q1-journals";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const TITLE =
  "How to Write a Compelling Cover Letter for High-Impact Q1 Journals";
const DESCRIPTION =
  "What editors need from a cover letter, how to state your contribution, show journal fit, declare related work, suggest reviewers, and a template with a checklist.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "cover letter for journal submission",
    "how to write a cover letter for Q1 journals",
    "journal cover letter template",
    "cover letter to editor",
    "suggest reviewers cover letter",
    "journal submission checklist",
    "describe contribution cover letter",
    "academic publishing cover letter",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "ScholarGrid",
    title: `${TITLE} | ScholarGrid`,
    description: DESCRIPTION,
    publishedTime: "2026-12-13T00:00:00Z",
    modifiedTime: "2026-12-13T00:00:00Z",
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
    q: "What should a cover letter to a journal editor include?",
    a: "Five things, each in a sentence or two: what the paper is (title, article type, journal), the contribution stated with specific, calibrated results, why it fits this journal through named connections to its recent content, the closest related work plus any overlapping preprint or submission, and brief confirmations of originality, ethics, data and code, funding, conflicts, authorship, and AI use where the journal asks.",
  },
  {
    q: "How long should a journal cover letter be?",
    a: "One page is a good default, roughly 250 to 400 words for most research articles. Longer is acceptable for reviews or complex submissions, and shorter is fine if nothing is lost. A letter that runs to two pages usually contains material that belongs in the manuscript or the submission forms. The journal's own instructions take precedence.",
  },
  {
    q: "Do editors actually read cover letters?",
    a: "It varies. At most journals the letter goes to the handling editor and not to reviewers, but there is little systematic evidence on how much it changes decisions, and some journals treat it as a formality or replace parts of it with form fields. A good letter cannot rescue a weak study. Its job is to remove avoidable doubt and make a good paper easy to say yes to.",
  },
  {
    q: "Should I suggest reviewers in my cover letter?",
    a: "If the journal invites suggestions, offer a restrained list of independent experts with relevant publications, institutional email addresses, and a short phrase on each person's expertise. Avoid collaborators, former supervisors, friends, and anyone you cannot justify. Journals have documented fabricated reviewer identities, so editors check suggestions closely. Keep exclusion requests rare, reasoned, and free of accusation.",
  },
  {
    q: "Do I need to mention AI use in the cover letter?",
    a: "Only if the journal asks for it there, and then in the journal's own wording. AI tools cannot be authors, and editorial bodies such as ICMJE and COPE ask that use be disclosed according to the journal's policy. If you used an AI tool to polish the letter, check every claim and citation yourself, because language models can overstate novelty and invent supporting details.",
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
      datePublished: "2026-12-13",
      dateModified: "2026-12-13",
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
          name: "How to Write a Compelling Cover Letter for Q1 Journals",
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
  { id: "why", title: "Why it matters, and its limits" },
  { id: "editor-needs", title: "What the editor needs" },
  { id: "contribution", title: "The contribution paragraph" },
  { id: "fit", title: "Showing fit with the journal" },
  { id: "prior-work", title: "Prior and related work" },
  { id: "declarations", title: "Declarations without clutter" },
  { id: "reviewers", title: "Suggested and excluded reviewers" },
  { id: "tone", title: "Tone, language, and length" },
  { id: "process", title: "A five-step process" },
  { id: "special-cases", title: "Special cases" },
  { id: "template", title: "Template and worked example" },
  { id: "checklist", title: "Pre-submission checklist" },
  { id: "limits", title: "What this can't settle" },
  { id: "faq", title: "FAQs" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/structure-q1-journal-paper-pass-desk-review",
    title: "Structure a Q1 Paper to Pass Desk Review",
    text: "What editors check first, and the order to build a paper in.",
  },
  {
    href: "/blog/fast-review-q1-q2-journals",
    title: "Finding Fast-Review Q1/Q2 Journals",
    text: "Shortlist, verify, and rank journals by quartile, real review times, and legitimacy.",
  },
  {
    href: "/blog/us-q1-journal-publishing-guide",
    title: "Publishing in US-Based Q1 Journals",
    text: "Reviewer expectations, reproducibility, and how to declare AI use.",
  },
  {
    href: "/blog/peer-review-response-strategy-tough-reviewers",
    title: "Peer Review Response Strategy",
    text: "Answer tough reviewers with evidence, courtesy, and a complete response letter.",
  },
];

/* ------------------------------------------------------------------ */
/* Cover letter template                                               */
/* ------------------------------------------------------------------ */

const COVER_LETTER = `[Date]

Dr [Editor surname]
Editor-in-Chief (or the title used by the journal)
[Exact journal name]

Dear Dr [Editor surname],

We submit "[Title]" as a [article type] for consideration in [Journal].

[Contribution] [Context in one sentence.] [Gap in one sentence.] We [what you did] and find [main result, with size and conditions]. This matters because [consequence for the field, stated without exaggeration].

[Fit] The work extends [topic] discussed recently in [Journal] (Author, Year) and is aimed at readers working on [subfield].

[Related work] The closest studies are [Author, Year] and [Author, Year]; they address [Y] but not [Z]. A preprint is available at [DOI or link]. [Describe any overlap.]

[Declarations] The work is original and not under consideration elsewhere. All authors have approved the submission. Ethics approval was granted by [body, number]. Data and code are archived at [repository, DOI]. Funding and conflicts of interest are declared in the manuscript. [AI use, if the journal requests it, in the journal's wording.]

[Reviewers] We suggest [Name, institution, email, one phrase on expertise] ... We ask that [Name] be excluded because [specific, documented reason].

Thank you for considering our manuscript.

Sincerely,
[Corresponding author, affiliation, email, ORCID]`;

const COVER_LETTER_HREF = `data:text/plain;charset=utf-8,${encodeURIComponent(
  COVER_LETTER
)}`;

/* ------------------------------------------------------------------ */
/* Reusable components                                                 */
/* ------------------------------------------------------------------ */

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
      className={`${linkClass} break-words`}
    >
      {children}
    </a>
  );
}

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
      <span aria-hidden="true" className="h-5 w-1 rounded-full bg-blue-800" />
      {children}
    </h3>
  );
}

function InShort({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 rounded-r-lg border-l-4 border-blue-800 bg-blue-50/60 px-4 py-3 text-[15px] italic leading-[1.8] text-slate-700">
      <strong className="not-italic text-blue-950">In short:</strong>{" "}
      {children}
    </p>
  );
}

function NumberedList({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="mt-4 space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-[15px] leading-[1.85] text-slate-700">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-900 text-xs font-bold text-white"
          >
            {index + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function TemplateBlock() {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <p className="text-sm font-semibold text-slate-900">
          cover-letter-template.txt
        </p>
        <a
          href={COVER_LETTER_HREF}
          download="cover-letter-template.txt"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          <Download size={15} aria-hidden="true" />
          Download
        </a>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap bg-slate-900 px-5 py-5 font-sans text-[14px] leading-relaxed text-slate-100">
        {COVER_LETTER}
      </pre>
    </div>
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

type TableRow = React.ReactNode[] | { group: string };

function DataTable({
  caption,
  headers,
  rows,
  minWidth = 640,
}: {
  caption: string;
  headers: string[];
  rows: TableRow[];
  minWidth?: number;
}) {
  return (
    <div className="my-7">
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="overflow-x-auto">
          <table
            className="w-full border-collapse text-left text-sm"
            style={{ minWidth }}
          >
            <caption className="sr-only">{caption}</caption>
            <thead>
              <tr className="bg-blue-950 text-white">
                {headers.map((h, headerIndex) => (
                  <th key={headerIndex} scope="col" className="px-4 py-3.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) =>
                "group" in row ? (
                  <tr key={rowIndex} className="border-b border-blue-100 bg-blue-50">
                    <th
                      scope="colgroup"
                      colSpan={headers.length}
                      className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-900"
                    >
                      {row.group}
                    </th>
                  </tr>
                ) : (
                  <tr
                    key={rowIndex}
                    className={`border-b border-slate-100 align-top ${
                      rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                    }`}
                  >
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className={`px-4 py-3 leading-relaxed ${
                          cellIndex === 0
                            ? "font-semibold text-slate-900"
                            : "text-slate-600"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
        {caption}
      </p>
    </div>
  );
}

function Figure({
  src,
  alt,
  width,
  height,
  maxW,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  maxW: string;
  caption: string;
}) {
  return (
    <figure className="my-7">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`mx-auto h-auto w-full ${maxW} rounded-lg border border-slate-200 bg-white`}
        />
      </div>
      <figcaption className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* References                                                          */
/* ------------------------------------------------------------------ */

const referenceList: React.ReactNode[] = [
<>{"Amano, T., Ramírez-Castañeda, V., Berdejo-Espinola, V., et al. (2023). The manifold costs of being a non-native English speaker in science. "}<i>{"PLOS Biology, 21"}</i>{"(7), Article e3002184. "}<Ext href={"https://doi.org/10.1371/journal.pbio.3002184"}>{"https://doi.org/10.1371/journal.pbio.3002184"}</Ext></>,
<>{"Bornmann, L., Mutz, R., & Daniel, H.-D. (2010). A reliability-generalization study of journal peer reviews: A multilevel meta-analysis of inter-rater reliability and its determinants. "}<i>{"PLOS ONE, 5"}</i>{"(12), Article e14331. "}<Ext href={"https://doi.org/10.1371/journal.pone.0014331"}>{"https://doi.org/10.1371/journal.pone.0014331"}</Ext></>,
<>{"Boutron, I., Dutton, S., Ravaud, P., & Altman, D. G. (2010). Reporting and interpretation of randomized controlled trials with statistically nonsignificant results for primary outcomes. "}<i>{"JAMA, 303"}</i>{"(20), 2058–2064. "}<Ext href={"https://doi.org/10.1001/jama.2010.651"}>{"https://doi.org/10.1001/jama.2010.651"}</Ext></>,
<>{"Committee on Publication Ethics. (2023). "}<i>{"Position statement: Authorship and AI tools"}</i>{" [Guidance document]. "}<Ext href={"https://publicationethics.org"}>{"https://publicationethics.org"}</Ext></>,
<>{"Haug, C. J. (2015). Peer-review fraud: Hacking the scientific publication process. "}<i>{"New England Journal of Medicine, 373"}</i>{"(25), 2393–2395. "}<Ext href={"https://doi.org/10.1056/NEJMp1512330"}>{"https://doi.org/10.1056/NEJMp1512330"}</Ext></>,
<>{"International Committee of Medical Journal Editors. (n.d.). "}<i>{"Recommendations for the conduct, reporting, editing, and publication of scholarly work in medical journals"}</i>{" [Guidance document]. "}<Ext href={"https://www.icmje.org/recommendations/"}>{"https://www.icmje.org/recommendations/"}</Ext></>,
<>{"Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. "}<i>{"Patterns, 4"}</i>{"(7), Article 100779. "}<Ext href={"https://doi.org/10.1016/j.patter.2023.100779"}>{"https://doi.org/10.1016/j.patter.2023.100779"}</Ext></>,
<>{"Mensh, B., & Kording, K. (2017). Ten simple rules for structuring papers. "}<i>{"PLOS Computational Biology, 13"}</i>{"(9), Article e1005619. "}<Ext href={"https://doi.org/10.1371/journal.pcbi.1005619"}>{"https://doi.org/10.1371/journal.pcbi.1005619"}</Ext></>,
<>{"Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. "}<i>{"Scientific Reports, 13"}</i>{", Article 14045. "}<Ext href={"https://doi.org/10.1038/s41598-023-41032-5"}>{"https://doi.org/10.1038/s41598-023-41032-5"}</Ext></>
];

/* ------------------------------------------------------------------ */
/* Article body                                                        */
/* ------------------------------------------------------------------ */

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
                Academic Publishing
              </span>
            </nav>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Academic Publishing
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Research Communication
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-13">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Clock size={14} aria-hidden="true" />
                14 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              How to Write a Compelling Cover Letter for High-Impact Q1 Journals
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-blue-100/90 sm:text-lg sm:leading-8">
              What editors need, how to state your contribution, and what to
              declare, with a one-page template and a checklist to run before
              you submit.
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
                    Academic Publishing and Research Communication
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
            <NumberedHeading id="why" num="01">{"Why the cover letter matters, and what it cannot do"}</NumberedHeading>

            <InShort><>{"it is the only part of the submission addressed to the editor alone, and it should answer the editor’s first questions before they have to ask."}</></InShort>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Most of a submission is written for reviewers: the abstract, the methods, the figures, the discussion. The cover letter is different. At most journals it goes to the handling editor and not to the reviewers, and it arrives at the moment the editor decides whether the manuscript deserves a place in the review queue. In a few sentences it can explain why this paper belongs in this journal, what it adds to what is already known, and whether the submission is complete and compliant."}{" For what editors check before reviewers are involved, see our guide to "}<Int href="/blog/structure-q1-journal-paper-pass-desk-review">structuring a Q1 paper to pass desk review</Int>{"."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"There are limits to that claim, and it is worth stating them plainly. There is little systematic evidence on how much a cover letter changes editorial decisions, and editors disagree about its importance. Some journals treat it as a formality, and some replace parts of it with fields in the submission form. A letter cannot rescue a weak study, and peer review is a noisy process in which agreement between reviewers is often low ("}<Ext href="https://doi.org/10.1371/journal.pone.0014331">{"Bornmann et al., 2010"}</Ext>{"), so no letter can promise an outcome. What follows is based on editorial guidance and on the practical logic of what an editor needs, not on measured effects. The aim is modest and realistic: to remove avoidable doubt and to make a good paper easy to say yes to."}</p>

            <section aria-labelledby="glance-heading" className="my-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <h2 id="glance-heading" className="font-serif text-lg font-bold text-slate-950">{"At a glance"}</h2>
            <p className="mt-3 text-[15px] leading-[1.85] text-slate-700">{"Write for a busy editor who has a few minutes and five questions: "}<strong>{"what is it, why here, what is new, is it complete, who can review it"}</strong>{". State the contribution in "}<strong>{"specific, calibrated terms"}</strong>{". Avoid both hype and understatement (Figure 2). Show fit by naming "}<strong>{"real connections"}</strong>{" to the journal’s recent content, not by flattery. Declare related work, ethics, data, funding, conflicts, authorship, and AI use "}<strong>{"briefly and accurately"}</strong>{". Suggest independent reviewers with care, and never propose people you cannot justify. Keep it to "}<strong>{"one page"}</strong>{", check every fact, and have someone else read it."}</p>
            </section>

            <NumberedHeading id="editor-needs" num="02">{"What the editor needs from it"}</NumberedHeading>

            <InShort><>{"five questions, each answered in a sentence or two, in a predictable order."}</></InShort>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Editors read cover letters quickly, so the structure should let them find each answer without searching. Figure 1 shows a typical one-page layout and the question each block answers. The order matters less than completeness, but a consistent order helps, and the contribution paragraph should come early because it carries most of the weight."}</p>

            <Figure src="/blogs/fig98.png" alt="Anatomy of a one-page cover letter, with the editor’s question that each block answers" width={1177} height={1062} maxW="max-w-2xl" caption={"Figure 1. Anatomy of a one-page cover letter, with the editor’s question that each block answers. Lengths are rough guides, not requirements, and some journals specify their own content."} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The first block names the journal correctly, addresses the editor by name where it is known, and gives the title and article type. Errors here, such as the wrong journal or a misspelled name, are the commonest sign of a letter that was reused without care, and they cost credibility before the editor reads anything else. If the editor’s name is unclear, a neutral salutation is better than a guess."}</p>

            <NumberedHeading id="contribution" num="03">{"Writing the contribution paragraph"}</NumberedHeading>

            <InShort><>{"say what you found, in terms specific enough to be checked."}</></InShort>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The contribution paragraph is the centre of the letter. A reliable structure follows the context, content, conclusion pattern that "}<Ext href="https://doi.org/10.1371/journal.pcbi.1005619">{"Mensh and Kording (2017)"}</Ext>{" recommend for papers at every scale: one sentence of context that places the problem, one that names the gap, one or two that say what you did and found, and one that states why it matters. The result should be stated with its size and conditions wherever the field allows, for example the improvement over a named baseline with an interval, and not with adjectives."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Calibration is the hardest part. Claims at both ends of the scale do harm. An overclaim is read as a lack of judgement, and an understated claim gives the editor no reason to proceed. Research on reports of randomised trials with non-significant primary results has shown that “spin”, meaning emphasis on beneficial findings in spite of the primary result, is common in how studies are described ("}<Ext href="https://doi.org/10.1001/jama.2010.651">{"Boutron et al., 2010"}</Ext>{"), and editors are well aware of the habit. Figure 2 shows a ladder of claim strength. The aim is the middle rung, a claim that is specific enough to be wrong and supported well enough to be right."}</p>

            <Figure src="/blogs/fig99.png" alt="A ladder of claim strength for the contribution statement, with placeholder examples" width={1156} height={779} maxW="max-w-3xl" caption={"Figure 2. A ladder of claim strength for the contribution statement, with placeholder examples. The calibrated rung names the quantity, the comparison, and the conditions."} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Table 1 gives six common sentences from weak letters, with stronger versions. The pattern in each rewrite is the same: replace an assertion of importance with the evidence of it."}</p>

            <DataTable caption={"Table 1. From generic to specific: rewriting common cover-letter sentences"} headers={["Weak", "Stronger", "Why"]} minWidth={680} rows={[
            [<>{"“We are pleased to submit our novel and groundbreaking manuscript.”"}</>, <>{"“We submit ’[Title]’ as a Research Article for consideration in [Journal].”"}</>, <>{"Opening praise tells the editor nothing. The submission line tells them what to expect."}</>],
            [<>{"“This paper is extremely important for the field.”"}</>, <>{"“[Result] helps resolve the discrepancy between [A] and [B] reported in [Author, Year] and [Author, Year].”"}</>, <>{"Importance should be shown by what the result changes, not asserted."}</>],
            [<>{"“To our knowledge, this is the first study of [X].”"}</>, <>{"“Earlier work addresses [Y] (Author, Year) but not [Z]. We address [Z] by [approach].”"}</>, <>{"A priority claim invites a quick search by the editor. State the gap precisely."}</>],
            [<>{"“The results are highly significant.”"}</>, <>{"“The method reduces [error or cost] by [effect size, interval] relative to [baseline] across [n cases].”"}</>, <>{"Numbers and baselines are checkable. Adjectives are not."}</>],
            [<>{"“Your journal is the ideal venue for our work.”"}</>, <>{"“The work extends recent discussion in [Journal] on [topic] (Author, Year) and is aimed at readers working on [subfield].”"}</>, <>{"Fit is demonstrated through named connections to the journal’s content."}</>],
            [<>{"“We hope you will consider our paper.”"}</>, <>{"“All authors approved the submission, and the work is not under consideration elsewhere.”"}</>, <>{"Declare the facts the editor needs, not hopes."}</>]
            ]} />

            <NumberedHeading id="fit" num="04">{"Showing fit with the journal"}</NumberedHeading>

            <InShort><>{"demonstrate that you have read the journal, not that you admire it."}</></InShort>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Editors can tell when a letter has been sent to ten journals with the name changed. Real fit is shown through content. Read the journal’s aims and scope, the article types it accepts, and its last year or two of papers, then say in two or three sentences how your work connects: it extends or challenges a line of work that appeared there, it addresses a readership the journal serves, or it fits an article type or special issue. Cite one or two relevant articles from the journal if they exist, because that signals that the paper joins an existing conversation."}{" If you are still choosing where to send the paper, our workflow for "}<Int href="/blog/fast-review-q1-q2-journals">finding fast-review Q1/Q2 journals</Int>{" shows how to shortlist and verify journals by scope, quartile, and real review times."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Avoid flattery, which adds length without information, and avoid claiming fit that the editor can disprove in a minute. If your paper sits at the edge of the scope, say so openly and explain why you believe the readership will value it. A frank sentence is more persuasive than an attempt to stretch the scope."}{" Before you commit to a journal, check that it is legitimate with the "}<Ext href="https://thinkchecksubmit.org">{"Think. Check. Submit."}</Ext>{" checklist, and look up its indexing and quartile in "}<Ext href="https://www.scimagojr.com">{"Scimago Journal & Country Rank"}</Ext>{" or the "}<Ext href="https://doaj.org">{"Directory of Open Access Journals"}</Ext>{"."}</p>

            <NumberedHeading id="prior-work" num="05">{"Positioning against prior and related work"}</NumberedHeading>

            <InShort><>{"name the closest studies, and declare anything that overlaps."}</></InShort>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Editors assess novelty by comparison, and the comparison is easiest when you supply it. Name the one to three closest studies and state the difference in a sentence each. Be careful with claims of priority. If you write that the work is the first of its kind, you should be able to describe the search that supports the claim, and the editor may test it. A precise gap, such as “earlier work treats [Y] but not [Z]”, is both safer and more informative."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Overlap must be declared and not left for the editor to discover. Mention any preprint, conference version, thesis chapter, or related manuscript under review elsewhere, and explain how the submission differs. The "}<Ext href="https://www.icmje.org/recommendations/">{"ICMJE recommendations"}</Ext>{" address overlapping publication and prior reporting in some detail, and many journals follow them ("}<Ext href="https://www.icmje.org/recommendations/">{"International Committee of Medical Journal Editors, n.d."}</Ext>{"). A short, plain sentence at this point prevents a misunderstanding that could otherwise lead to rejection."}</p>

            <NumberedHeading id="declarations" num="06">{"Declarations without clutter"}</NumberedHeading>

            <InShort><>{"confirm the essentials in one or two sentences and leave the detail to the manuscript."}</></InShort>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The letter is not the place for full declarations, which belong in the manuscript and the submission forms. It should, however, confirm the points an editor checks first, and it should be consistent with the rest of the package. Table 2 lists the usual items, what to say, and where the detail should live."}{" Many journals also ask for an "}<Ext href="https://orcid.org">{"ORCID iD"}</Ext>{" for each author, and the "}<Ext href="https://credit.niso.org">{"CRediT taxonomy"}</Ext>{" is a common way to describe author contributions."}</p>

            <DataTable caption={"Table 2. Declarations to confirm in the letter"} headers={["Item", "What to say in the letter", "Where the detail belongs"]} minWidth={680} rows={[
            [<>{"Originality and exclusivity"}</>, <>{"State that the work is original and not under consideration elsewhere."}</>, <>{"Submission form and manuscript."}</>],
            [<>{"Related work and preprints"}</>, <>{"Name any preprint, conference version, or overlapping publication and explain the difference."}</>, <>{"Manuscript introduction, with citations."}</>],
            [<>{"Ethics approval"}</>, <>{"One sentence naming the approving body, or why approval was not required."}</>, <>{"Methods section."}</>],
            [<>{"Data and code"}</>, <>{"State where they are archived, or why access is restricted."}</>, <>{"Data availability statement."}</>],
            [<>{"Funding and conflicts"}</>, <>{"Confirm that declarations are complete and consistent with the manuscript."}</>, <>{"Submission forms and manuscript."}</>],
            [<>{"Authorship"}</>, <>{"Confirm that all authors approved the final submission."}</>, <>{"Submission system and contribution statement."}</>],
            [<>{"AI use"}</>, <>{"Mention it if the journal asks for disclosure in the letter, using the journal’s wording."}</>, <>{"Declaration section of the manuscript."}</>]
            ]} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"A word on authorship and AI. Editorial bodies agree that AI tools cannot be authors, and the "}<Ext href="https://www.icmje.org/recommendations/">{"ICMJE recommendations"}</Ext>{" and the "}<Ext href="https://publicationethics.org">{"COPE position statement"}</Ext>{" ask that their use be disclosed according to the journal’s policy ("}<Ext href="https://www.icmje.org/recommendations/">{"International Committee of Medical Journal Editors, n.d."}</Ext>{"; "}<Ext href="https://publicationethics.org">{"Committee on Publication Ethics, 2023"}</Ext>{"). If you use an AI tool to polish the letter, the same care applies as for the manuscript. Language models can overstate novelty and invent supporting details, and they can fabricate references with plausible-looking details ("}<Ext href="https://doi.org/10.1038/s41598-023-41032-5">{"Walters & Wilder, 2023"}</Ext>{"), so every claim and citation in the letter must be checked by an author. Do not rely on AI-text detectors as evidence either way, since they have been shown to misclassify writing by non-native English speakers ("}<Ext href="https://doi.org/10.1016/j.patter.2023.100779">{"Liang et al., 2023"}</Ext>{")."}{" Our guide to "}<Int href="/blog/us-q1-journal-publishing-guide">publishing in US-based Q1 journals</Int>{" covers AI disclosure wording and what reviewers expect from reproducibility materials in more detail."}</p>

            <NumberedHeading id="reviewers" num="07">{"Suggested and excluded reviewers"}</NumberedHeading>

            <InShort><>{"be useful, be independent, and be able to justify every name."}</></InShort>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Many journals invite suggested reviewers, and some invite exclusions. The best suggestions are independent experts with relevant publications, no recent collaboration or institutional tie to the authors, and a clear reason why they are suitable. Give names, institutions, and institutional email addresses, with a short phrase on each person’s expertise. Avoid collaborators, former supervisors, and friends, and avoid anyone you cannot reach through a verifiable institutional address."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"This is not just etiquette. Journals have documented cases in which authors supplied fabricated reviewer identities and personal email addresses so that they could review their own work, and editors now check suggested reviewers closely ("}<Ext href="https://doi.org/10.1056/NEJMp1512330">{"Haug, 2015"}</Ext>{"). A restrained list of well-justified names signals integrity. Exclusion requests should be rare and reasoned, for instance a direct competitor or a documented conflict, and they should be stated without accusation."}</p>

            <NumberedHeading id="tone" num="08">{"Tone, language, and length"}</NumberedHeading>

            <InShort><>{"plain, formal, and short. One page is a good default unless the journal says otherwise."}</></InShort>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The right tone is professional and direct, without stiffness. Short declarative sentences work better than long ones, because an editor skims. Replace adjectives of importance with specifics, and prefer active verbs: “we show”, “we measure”, “we derive”. Words such as “novel”, “groundbreaking”, and “first” should appear only when they can be defended in the next sentence."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"For authors writing in a second language, language is a real extra burden in publishing ("}<Ext href="https://doi.org/10.1371/journal.pbio.3002184">{"Amano et al., 2023"}</Ext>{"), and a cover letter is a good place to apply the discipline of simple, precise sentences. Editors are rarely troubled by plain English, and they are often troubled by vague or inflated phrasing. If you use professional editing or an AI tool for language, check that it has not strengthened a claim or altered a number, and follow any disclosure rule that applies."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"A page of roughly 250 to 400 words suits most research articles. Longer is acceptable for reviews or complex submissions. Shorter is fine if nothing is lost. A letter that runs to two pages usually contains material that belongs elsewhere."}</p>

            <NumberedHeading id="process" num="09">{"A five-step writing process"}</NumberedHeading>

            <InShort><>{"write the letter after the abstract, in this order, and revise once with the editor’s questions in mind."}</></InShort>

            <NumberedList items={[
            <><strong>{"Write the abstract and the one-sentence contribution first."}</strong>{" The letter should say nothing that the abstract does not support, so settle the abstract before drafting the letter."}</>,
            <><strong>{"Collect the facts."}</strong>{" The journal’s exact name and article type, the editor’s name, two or three recent journal articles that connect to your work, the closest prior studies, the preprint link, the ethics approval number, the data archive identifier, and the list of reviewer suggestions with institutional contact details."}</>,
            <><strong>{"Draft each block in order,"}</strong>{" following Figure 1, and keep to the sentence budgets. If the contribution block needs more than five sentences, the contribution is not yet clear."}</>,
            <><strong>{"Read it as the editor."}</strong>{" For each block, ask the editor’s question from Figure 1 and check that the block answers it. Cut anything that answers no question."}</>,
            <><strong>{"Verify and hand it over."}</strong>{" Check every number, name, and citation against the manuscript, and ask one colleague outside the project to read it cold. If they cannot state the contribution afterwards, revise it."}</>
            ]} />

            <SubHeading>{"Mistakes editors notice first"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"A short list of recurring problems is worth knowing, because each is easy to prevent. A letter addressed to the wrong journal or editor suggests mass submission. A letter that repeats the abstract word for word wastes the one chance to add context. Claims in the letter that the manuscript does not support, such as a stronger result or a wider scope, are read as spin. Missing or inconsistent declarations create queries and delay. Reviewer suggestions with personal email addresses or obvious ties raise integrity concerns. And a letter that is simply too long suggests an author who has not decided what matters most."}</p>

            <NumberedHeading id="special-cases" num="10">{"Special cases"}</NumberedHeading>

            <InShort><>{"different submissions need different letters."}</></InShort>

            <BulletList items={[
            <><strong>{"Resubmission after rejection elsewhere."}</strong>{" Do not mention earlier reviewers by name or criticise them. If the journal accepts transferred reviews or asks about prior submissions, say so plainly and describe the substantive changes you made. Do not pretend that the manuscript has not been submitted before if the form asks."}</>,
            <><strong>{"Revised submission."}</strong>{" The cover letter for a revision is brief. It thanks the editor, summarises the main changes in a few sentences, and points to the separate point-by-point response to reviewers, which carries the detail. Flag any place where you disagreed with a reviewer and why."}{" Our guide to "}<Int href="/blog/peer-review-response-strategy-tough-reviewers">responding to tough reviewers</Int>{" covers the point-by-point letter in full."}</>,
            <><strong>{"Presubmission enquiry."}</strong>{" Where journals invite enquiries, the letter is shorter and more direct: a summary of about 150 to 250 words and a question, such as whether the topic and article type fit the journal’s scope."}</>,
            <><strong>{"Special issues and invited papers."}</strong>{" Name the issue and the guest editors if applicable, and explain how the paper fits the theme."}</>,
            <><strong>{"Review articles."}</strong>{" State the scope, the search strategy at a sentence level, and how the review differs from existing ones on the topic."}</>,
            <><strong>{"Short communications and urgent results."}</strong>{" Explain briefly why the result merits rapid or compact publication, with evidence and not emphasis."}</>
            ]} />

            <NumberedHeading id="template" num="11">{"A template and a worked example"}</NumberedHeading>

            <InShort><>{"adapt the structure, replace every placeholder, and delete any element the journal does not need."}</></InShort>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The template below follows the layout of Figure 1. The placeholders in square brackets must be replaced with facts, and any element that does not apply should be removed. It is a starting point and not a script: a letter that reads like a template is a weaker letter."}</p>

            <TemplateBlock />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"To show how the contribution paragraph changes between a weak and a strong version, here are two drafts with placeholders in place of results. The first could describe any paper, and the second can only describe one."}</p>

            <div className="my-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-red-200 bg-red-50/60 p-5"><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-red-800">{"Weak"}</p><p className="mt-2 text-[14px] leading-[1.8] text-slate-700">{"In this paper, we study an important problem in [field]. Our novel approach achieves excellent results and is a significant contribution. We believe it will be of great interest to your readers."}</p></div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5"><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-800">{"Strong"}</p><p className="mt-2 text-[14px] leading-[1.8] text-slate-700">{"[Methods for X] degrade when [condition], which limits [application]. We develop [method], which [key idea in plain terms]. Across [n cases or datasets], [method] reduced [error or cost] by [effect size, interval] relative to [named baseline]; the result held under [robustness check] but not when [limitation]. The finding bears on [specific question the journal’s readers care about]."}</p></div>
            </div>

            <NumberedHeading id="checklist" num="12">{"Pre-submission checklist"}</NumberedHeading>

            <InShort><>{"a final audit that catches the errors editors notice first."}</></InShort>

            <DataTable caption={"Table 3. Cover letter checklist"} headers={["Check", "What to confirm"]} minWidth={560} rows={[
            { group: "Content" },
            [<>{"One-sentence contribution"}</>, <>{"I can state what the paper shows, how, and why it matters in one sentence."}</>],
            [<>{"Calibrated claims"}</>, <>{"Every claim in the letter appears in the abstract and is supported by the results (Figure 2)."}</>],
            [<>{"Fit"}</>, <>{"I name one or two recent articles or topics from the journal and explain the connection."}</>],
            [<>{"Prior work"}</>, <>{"The closest studies are named, and overlapping work is declared."}</>],
            { group: "Compliance" },
            [<>{"Declarations"}</>, <>{"Originality, ethics, data and code, funding, conflicts, authorship and AI use are covered."}</>],
            [<>{"Reviewers"}</>, <>{"Suggestions are independent, with institutional contacts and short justifications."}</>],
            [<>{"Journal instructions"}</>, <>{"I followed any specific requirements for the letter or submission form."}</>],
            { group: "Form" },
            [<>{"Names and facts"}</>, <>{"The editor’s name, journal name, article type, title, and word counts are correct."}</>],
            [<>{"Length"}</>, <>{"The letter fits on one page unless the journal asks for more."}</>],
            [<>{"Consistency"}</>, <>{"Title, numbers, and claims match the manuscript, abstract, and forms."}</>],
            [<>{"Verification"}</>, <>{"No figure, reference, or claim came unchecked from an AI tool."}</>],
            [<>{"Proofreading"}</>, <>{"A colleague outside the project has read it once."}</>]
            ]} />

            <NumberedHeading id="limits" num="13">{"What this article cannot settle"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Journals vary in what they ask of a letter, and the journal’s own instructions always take precedence. Some want specific statements, some forbid certain content, and some do not read letters at all. The advice here is general, it comes from editorial guidance and practical reasoning and not from trial evidence, and fields differ in their norms. No letter makes up for a manuscript that is not ready."}{" Publisher guidance shows how much requirements differ, for example the "}<Ext href="https://www.elsevier.com/researcher/author">{"Elsevier author pages"}</Ext>{", the "}<Ext href="https://journals.ieeeauthorcenter.ieee.org">{"IEEE Author Center"}</Ext>{", the "}<Ext href="https://www.nature.com/nature-portfolio/editorial-policies">{"Nature Portfolio editorial policies"}</Ext>{", and "}<Ext href="https://www.science.org/content/page/science-journals-editorial-policies">{"Science’s editorial policies"}</Ext>{"."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The useful discipline is the one that runs through every good letter. Say what the paper does, in terms that can be checked. Show why this journal. Declare what an editor needs to know before they ask. Then stop. A letter that does those four things in a page has done its job, and the paper can speak for itself."}</p>

            {/* FAQ */}
            <NumberedHeading id="faq" num="14">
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
                Keep building your submission workflow
              </p>
              <p className="mt-2 text-sm leading-[1.8] text-slate-700">
                A good cover letter is one part of a strong submission. Continue with the rest of the Knowledge Library for desk review, journal selection, and responding to reviewers.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog/structure-q1-journal-paper-pass-desk-review"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Read the desk review guide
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

              <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
                Confirm all links, DOIs, and page ranges at the source before
                citing.
              </p>

              <ul className="mt-5 space-y-3 text-[13px] leading-[1.8] text-slate-600 sm:text-sm">
                {referenceList.map((reference, index) => (
                  <li key={index} className="pl-6 -indent-6">
                    {reference}
                  </li>
                ))}
              </ul>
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
                  Cover letter template
                </p>
                <p className="mt-2 text-[13px] leading-[1.8] text-slate-600">
                  The one-page template from this guide. Replace every
                  placeholder with facts.
                </p>
                <a
                  href={COVER_LETTER_HREF}
                  download="cover-letter-template.txt"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-blue-950"
                >
                  Download template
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
              <li><Link href={SLUG} className="transition hover:text-white">Cover Letter for Q1 Journals</Link></li>
              <li><Link href="/blog/structure-q1-journal-paper-pass-desk-review" className="transition hover:text-white">Structure a Q1 Paper for Desk Review</Link></li>
              <li><Link href="/blog/fast-review-q1-q2-journals" className="transition hover:text-white">Fast-Review Q1/Q2 Journals</Link></li>
              <li><Link href="/blog/us-q1-journal-publishing-guide" className="transition hover:text-white">Publishing in US-Based Q1 Journals</Link></li>
              <li><Link href="/blog/peer-review-response-strategy-tough-reviewers" className="transition hover:text-white">Peer Review Response Strategy</Link></li>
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