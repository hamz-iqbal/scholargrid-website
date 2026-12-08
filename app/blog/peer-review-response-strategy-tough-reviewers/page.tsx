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
  Lightbulb,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* SEO: metadata, FAQs and structured data                             */
/* ------------------------------------------------------------------ */

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://scholargrid.org"
).replace(/\/$/, "");

const SLUG = "/blog/peer-review-response-strategy-tough-reviewers";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const TITLE =
  "Peer Review Response Strategy: Answering Tough Reviewers Without Losing Your Temper";
const DESCRIPTION =
  "How to cool off, sort every reviewer comment by type, write a complete and courteous response letter, disagree with evidence, and handle hostile reviews, appeals, and AI tools.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "response to reviewers",
    "how to respond to peer review comments",
    "reviewer response letter template",
    "handling harsh reviewer comments",
    "disagree with reviewer politely",
    "journal appeal decision",
    "revise and resubmit strategy",
    "peer review rebuttal",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "ScholarGrid",
    title: `${TITLE} | ScholarGrid`,
    description: DESCRIPTION,
    publishedTime: "2026-12-08T00:00:00Z",
    modifiedTime: "2026-12-08T00:00:00Z",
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
    q: "How long should I wait before drafting a response to reviewers?",
    a: "A common rule is not to write any reply text for at least a day after the decision email, and longer if the deadline allows. Use the time to read and sort the comments, not to answer them. The first read is for feeling, the second for understanding, and drafting comes after both.",
  },
  {
    q: "How do I disagree with a reviewer without hurting my chances?",
    a: "Concede early where the reviewer is right, rebut with evidence such as a new analysis, a citation, or a clarified passage, and offer a middle path when you cannot do what is asked. Never use sarcasm, and never set one reviewer against another. If reviewers conflict, say so neutrally and ask the editor for guidance.",
  },
  {
    q: "What should a point-by-point response letter include?",
    a: "A short cover note to the editor, then a reply to every comment from every reviewer. For each comment, quote it exactly, acknowledge it, state what you did or explain why you did not, and give the page and line where the change can be found. Minor comments need an answer too.",
  },
  {
    q: "When is it reasonable to appeal a decision?",
    a: "Many journals accept appeals only on defined grounds, such as a factual error that changed the outcome, a procedural problem, or a conflict of interest, and policies differ. If you can show a reviewer's mistake with evidence, a short, polite, factual appeal is reasonable. If you simply disagree, revising and resubmitting elsewhere is usually faster.",
  },
  {
    q: "Can I use AI tools to help write my response to reviewers?",
    a: "Carefully. Do not paste an unpublished manuscript or data into a public tool, read every AI edit against the original so a scientific claim is not weakened, and verify every reference you add, since language models can invent citations. Check whether your journal's AI policy extends to the response stage.",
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
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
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
          name: "Peer Review Response Strategy",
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
  { id: "personal", title: "Why tough reviews feel personal" },
  { id: "cool-off", title: "Stage 1: Cool off" },
  { id: "triage", title: "Stage 2: Triage every comment" },
  { id: "letter", title: "Stage 3: Write the response letter" },
  { id: "disagree", title: "Disagreeing without damage" },
  { id: "revision", title: "Managing the revision" },
  { id: "ai", title: "Using AI tools" },
  { id: "checklist", title: "Pre-send checklist" },
  { id: "lessons", title: "Your own lessons" },
  { id: "limits", title: "What this can't settle" },
  { id: "faq", title: "FAQs" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/paper-rejection-reasons",
    title: "Common Reasons Engineering Manuscripts Get Rejected",
    text: "The usual causes of rejection and methodological weaknesses, with fixes.",
  },
  {
    href: "/blog/structure-q1-journal-paper-pass-desk-review",
    title: "Structure a Q1 Paper to Pass Desk Review",
    text: "What editors check first, and the order to build a paper in.",
  },
  {
    href: "/blog/us-q1-journal-publishing-guide",
    title: "Publishing in US-Based Q1 Journals",
    text: "Reviewer expectations, reproducibility, and how to declare AI use.",
  },
  {
    href: "/blog/ai-in-scientific-research",
    title: "AI in Scientific Research",
    text: "Where AI helps, where it fails, and how to use it responsibly.",
  },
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

function Doi({ d }: { d: string }) {
  return <Ext href={`https://doi.org/${d}`}>{`https://doi.org/${d}`}</Ext>;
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

/** First-person experience note, written by the author */
function ExperienceNote({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-7 rounded-r-xl border-l-4 border-blue-800 bg-blue-50/70 px-5 py-5 sm:px-6">
      <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-900">
        <Lightbulb size={14} aria-hidden="true" />
        My Own Experience
      </p>
      <div className="mt-2 space-y-3 font-serif text-[16px] italic leading-[1.85] text-slate-800">
        {children}
      </div>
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

function DataTable({
  caption,
  headers,
  rows,
  minWidth = 640,
}: {
  caption: string;
  headers: string[];
  rows: React.ReactNode[][];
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
              ))}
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

/** Pre-send checklist with group header rows (Table 3) */
type CheckItem = { group: string } | { check: string; confirm: string };

const checkRows: CheckItem[] = [
  { group: "Before you write" },
  {
    check: "Cooling-off done",
    confirm:
      "I have read the reviews, reacted privately, and waited before drafting.",
  },
  {
    check: "Every comment sorted",
    confirm: "Each comment has a category and a planned action (Figure 2).",
  },
  { group: "In the letter" },
  {
    check: "Complete",
    confirm:
      "Every comment from every reviewer and the editor is answered, including minor ones.",
  },
  {
    check: "Verbatim quotes",
    confirm: "Each comment is quoted exactly, not paraphrased.",
  },
  {
    check: "Located changes",
    confirm:
      "Every change is tied to a page and line, or to a new figure, table, or supplement.",
  },
  {
    check: "Evidence for disagreement",
    confirm: "Every rebuttal cites data or a source, not only a view.",
  },
  {
    check: "Tone check",
    confirm: "No sarcasm, no accusation, no comparison between reviewers.",
  },
  { group: "Before you send" },
  {
    check: "Consistency",
    confirm:
      "The manuscript, tracked-changes file, response letter, and archive all agree.",
  },
  {
    check: "Verified sources",
    confirm: "Every new reference was checked at the source.",
  },
  {
    check: "Outside reader",
    confirm: "A colleague has read the letter for tone and clarity.",
  },
];

function CheckTable() {
  return (
    <div className="my-7">
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <caption className="sr-only">Response letter checklist</caption>
            <thead>
              <tr className="bg-blue-950 text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Check
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What to confirm
                </th>
              </tr>
            </thead>
            <tbody>
              {checkRows.map((row, i) =>
                "group" in row ? (
                  <tr key={i} className="border-b border-blue-100 bg-blue-50">
                    <th
                      scope="colgroup"
                      colSpan={2}
                      className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-900"
                    >
                      {row.group}
                    </th>
                  </tr>
                ) : (
                  <tr key={i} className="border-b border-slate-100 bg-white align-top">
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {row.check}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-slate-600">
                      {row.confirm}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
        Table 3. Response letter checklist.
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
    <div className="my-7">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`mx-auto h-auto w-full ${maxW} rounded-lg border border-slate-200 bg-white`}
        />
      </div>
      <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
        {caption}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Table data                                                          */
/* ------------------------------------------------------------------ */

const commentTypeRows: React.ReactNode[][] = [
  [
    "Reviewer error",
    "The comment is factually wrong, for example a misread table or a misattributed result.",
    "Correct it politely with evidence and a page reference. Do not call the reviewer careless.",
  ],
  [
    "Misunderstanding",
    <>
      The reviewer misread something your text left ambiguous. Language
      barriers can compound this <Cite n={6} />.
    </>,
    "Treat it as a clarity problem. Rewrite the passage and say you have clarified it.",
  ],
  [
    "Feasible request",
    "An extra analysis, a robustness check, a missing control that you can run.",
    "Do it. Report the result, even when it is inconvenient.",
  ],
  [
    "Infeasible request",
    "A new experiment or dataset beyond the study's design or resources.",
    "Explain the constraint, offer the closest feasible alternative, and add the limitation.",
  ],
  [
    "Interpretive disagreement",
    "The reviewer reads the same data differently.",
    "Acknowledge the alternative, say why you prefer your reading, and soften the claim where the data allow both.",
  ],
  [
    "Scope creep",
    "\u201CWrite a different paper\u201D: a new question, population, or method.",
    "Decline courteously, say why it is outside this paper's question, and note it as future work.",
  ],
  [
    "Citation demands",
    <>
      Requests to cite specific papers, sometimes the reviewer&apos;s own, with
      no clear relevance. Coercive citation has been documented{" "}
      <Cite n={7} />.
    </>,
    "Cite where the work is genuinely relevant. If not, explain, and raise persistent cases with the editor.",
  ],
  [
    "Hostile or unprofessional tone",
    "Personal remarks or dismissive language.",
    "Answer only the substance, keep the tone neutral, and flag serious cases to the editor.",
  ],
];

const replyRows: React.ReactNode[][] = [
  [
    "\u201CThe reviewer clearly did not read our Methods.\u201D",
    "Accuses the reviewer and invites defensiveness.",
    "\u201CWe thank the reviewer and apologise that this was unclear. The sampling procedure now opens the Methods (p. 5, lines 88\u201395).\u201D",
  ],
  [
    "\u201CThis is outside the scope of our study.\u201D",
    "Reads as a dismissal with no reasoning.",
    "\u201CWe agree this would be informative. It lies outside the present design because [reason], so we now note it as a limitation and a direction for future work (p. 14).\u201D",
  ],
  [
    "\u201CWe respectfully disagree.\u201D",
    "A disagreement without evidence.",
    "\u201CWe considered this alternative. Our data argue against it because [evidence]; see new Supplementary Figure S3.\u201D",
  ],
  [
    "\u201CAs we already explained in the paper...\u201D",
    "Scolds the reader for our own unclear writing.",
    "\u201CWe have restated this more prominently (p. 7) to avoid ambiguity.\u201D",
  ],
  [
    "\u201CReviewer 2 is wrong, and Reviewer 1 agrees with us.\u201D",
    "Sets reviewers against each other.",
    "\u201CReviewers 1 and 2 recommend different approaches to [issue]. We followed [approach] because [reason], and would welcome the editor's guidance.\u201D",
  ],
  [
    "\u201CThe reviewer lacks a basic understanding of statistics.\u201D",
    "Personal, and ignores the substance.",
    "\u201CWe re-examined the analysis and now report [detail] (Table 2). We thank the reviewer for prompting a clearer description.\u201D",
  ],
];

/* ------------------------------------------------------------------ */
/* References                                                          */
/* ------------------------------------------------------------------ */

const referenceList: React.ReactNode[] = [
  <>
    Bornmann, L., Mutz, R., &amp; Daniel, H.-D. (2010). A
    reliability-generalization study of journal peer reviews: A multilevel
    meta-analysis of inter-rater reliability and its determinants.{" "}
    <i>PLOS ONE, 5</i>(12), e14331. <Doi d="10.1371/journal.pone.0014331" />
  </>,
  <>
    Jefferson, T., Rudin, M., Brodney Folse, S., &amp; Davidoff, F. (2007).
    Editorial peer review for improving the quality of reports of biomedical
    studies. <i>Cochrane Database of Systematic Reviews</i>, MR000016.{" "}
    <Doi d="10.1002/14651858.MR000016.pub3" />
  </>,
  <>
    Silbiger, N. J., &amp; Stubler, A. D. (2019). Unprofessional peer reviews
    disproportionately harm underrepresented groups in STEM.{" "}
    <i>PeerJ, 7</i>, e8247. <Doi d="10.7717/peerj.8247" />
  </>,
  <>
    Gross, J. J. (1998). The emerging field of emotion regulation: An
    integrative review. <i>Review of General Psychology, 2</i>(3), 271–299.{" "}
    <Doi d="10.1037/1089-2680.2.3.271" />
  </>,
  <>
    Kross, E., Bruehlman-Senecal, E., Park, J., et al. (2014). Self-talk as a
    regulatory mechanism: How you do it matters. <i>Journal of Personality and
    Social Psychology, 106</i>(2), 304–324. <Doi d="10.1037/a0035173" />
  </>,
  <>
    Amano, T., Ramírez-Castañeda, V., Berdejo-Espinola, V., et al. (2023). The
    manifold costs of being a non-native English speaker in science.{" "}
    <i>PLOS Biology, 21</i>(7), e3002184. <Doi d="10.1371/journal.pbio.3002184" />
  </>,
  <>
    Wilhite, A. W., &amp; Fong, E. A. (2012). Coercive citation in academic
    publishing. <i>Science, 335</i>(6068), 542–543.{" "}
    <Doi d="10.1126/science.1212540" />
  </>,
  <>
    Noble, W. S. (2017). Ten simple rules for writing a response to reviewers.{" "}
    <i>PLOS Computational Biology, 13</i>(10), e1005730.{" "}
    <Doi d="10.1371/journal.pcbi.1005730" />
  </>,
  <>
    Committee on Publication Ethics. <i>Ethical guidelines for peer
    reviewers.</i>{" "}
    <Ext href="https://publicationethics.org">https://publicationethics.org</Ext>{" "}
    (No DOI assigned. Use the current version.)
  </>,
  <>
    International Committee of Medical Journal Editors.{" "}
    <i>Recommendations for the Conduct, Reporting, Editing, and Publication of
    Scholarly Work in Medical Journals.</i>{" "}
    <Ext href="https://www.icmje.org/recommendations/">
      https://www.icmje.org/recommendations/
    </Ext>{" "}
    (No DOI assigned. Use the current version.)
  </>,
  <>
    Walters, W. H., &amp; Wilder, E. I. (2023). Fabrication and errors in the
    bibliographic citations generated by ChatGPT. <i>Scientific Reports,
    13</i>, 14045. <Doi d="10.1038/s41598-023-41032-5" />
  </>,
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
                Research Methods
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-08">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Clock size={14} aria-hidden="true" />
                14 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              Peer Review Response Strategy: Answering Tough Reviewers Without
              Losing Your Temper
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-blue-100/90 sm:text-lg sm:leading-8">
              How to cool off, sort every comment by type, write a complete and
              courteous response letter, and disagree with evidence, with a
              checklist to run before you send.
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
                    Academic Publishing and Research Methods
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
            <ExperienceNote>
              <p>
                Through my research work in applied mathematics and
                computational fluid dynamics, I have experienced how
                challenging the peer-review process can be, particularly when
                reviewers raise concerns about mathematical formulation,
                numerical validation, physical interpretation, or the
                presentation of results. Having contributed to more than 15
                peer-reviewed journal publications, I have learned that a
                critical reviewer comment should not be treated as a personal
                disagreement. In some cases, addressing a single technical
                observation requires revisiting numerical simulations,
                checking mathematical expressions, or strengthening the
                discussion with additional evidence.
              </p>
              <p>
                I have also learned the importance of responding to every
                comment systematically, even when I disagree with the
                reviewer. A clear, respectful, and evidence-based response is
                often more effective than a defensive explanation. My
                experience has taught me that the objective is not to win an
                argument with a reviewer, but to improve the scientific
                quality of the manuscript.
              </p>
            </ExperienceNote>

            {/* Introduction */}
            <p className={P}>
              Nearly every researcher knows what it&apos;s like to open a
              decision email. The first read hits you emotionally, the second
              comes out defensive, and it&apos;s only the third, usually a day
              later, that&apos;s actually analytical. By then you may have
              drafted a reply you&apos;ll be glad you never sent. A response to
              reviewers is scientific writing with an unusual audience: an
              editor deciding whether to keep going, and reviewers who are free
              to stay unconvinced. Winning the argument isn&apos;t the point.
              The point is showing that you took every concern seriously and
              that the paper is stronger because of it.
            </p>

            <p className={`${P} mt-4`}>
              This article lays out a practical strategy: how to cool off
              productively, how to sort comments into types that each need a
              different answer, and how to write a response letter that&apos;s
              both complete and courteous. It also shows how to disagree
              without hurting your chances, and covers hostile reviews,
              appeals, and using AI tools while you draft. If you are still
              earlier in the process, our guide to{" "}
              <Int href="/blog/structure-q1-journal-paper-pass-desk-review">
                structuring a Q1 paper to pass desk review
              </Int>{" "}
              covers what happens before reviewers see the manuscript.
            </p>

            {/* At a glance */}
            <section
              aria-labelledby="glance-heading"
              className="my-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
            >
              <h2
                id="glance-heading"
                className="font-serif text-lg font-bold text-slate-950"
              >
                At a glance
              </h2>
              <BulletList
                items={[
                  <>
                    Separate <strong>reacting</strong> from{" "}
                    <strong>responding</strong>. Read, feel it, then wait
                    before drafting.
                  </>,
                  <>
                    <strong>Sort every comment</strong> by type. Different
                    types need different answers (Figure 2, Table 1).
                  </>,
                  <>
                    Answer each comment in four moves: quote, acknowledge, act
                    or explain, locate the change (Figure 3).
                  </>,
                  <>
                    Disagree with <strong>evidence and courtesy</strong>, never
                    with sarcasm.
                  </>,
                  <>
                    Keep your own draft human-checked, and never paste an
                    unpublished manuscript into a public AI tool.
                  </>,
                  <>Run the checklist in Table 3 before you send.</>,
                ]}
              />
            </section>

            {/* 01 */}
            <NumberedHeading id="personal" num="01">
              Why tough reviews feel personal, and why they should not decide
              anything
            </NumberedHeading>

            <InShort>
              a harsh review is one reader&apos;s opinion on one version of the
              manuscript.
            </InShort>

            <p className={`${P} mt-5`}>
              A review targets a manuscript, but it lands on a person. Some of
              the sting comes from treating it like a verdict when it
              isn&apos;t one. Reviewers disagree far more than authors tend to
              assume, and a meta-analysis of reliability studies found low
              agreement between reviewers of the same manuscript{" "}
              <Cite n={1} />. So one harsh report says less about your paper
              than it feels like it does, and a favorable one doesn&apos;t
              guarantee anything either.
            </p>

            <p className={`${P} mt-4`}>
              It&apos;s also worth keeping the system&apos;s limits in mind. A
              Cochrane review of editorial peer review found limited evidence
              that it improves the quality of reports <Cite n={2} />. That
              doesn&apos;t make reviews unimportant, since the editor&apos;s
              decision rests on them, but it does mean you can take the
              substance seriously without treating every sentence as
              authoritative. Unprofessional reviews happen too, and a
              survey-based study has documented both their occurrence and
              their uneven effects on researchers <Cite n={3} />. If a review
              crosses a line, matching it isn&apos;t the right move. For the
              wider picture of why papers fail in review, see our guide to{" "}
              <Int href="/blog/paper-rejection-reasons">
                common reasons manuscripts get rejected
              </Int>
              .
            </p>

            <ExperienceNote>
              <p>
                One of the most challenging aspects of my research experience
                has been receiving reviewer comments questioning the
                reliability of numerical results and the adequacy of
                mathematical validation. Such comments can be difficult to
                accept, particularly when considerable time has been invested
                in developing computational models, running simulations, and
                interpreting the results. My initial reaction was to revisit
                the relevant calculations and examine whether the criticism
                was justified. Rather than responding immediately, I found it
                more productive to check the governing equations, numerical
                procedures, boundary conditions, and supporting results.
              </p>
              <p>
                In retrospect, I could have saved time by separating the
                reviewer&apos;s technical concerns from the tone of the
                comments. I learned that criticism is not necessarily entirely
                right or wrong; sometimes it identifies a genuine weakness
                that requires clarification, additional validation, or a more
                precise scientific explanation.
              </p>
            </ExperienceNote>

            {/* 02 */}
            <NumberedHeading id="cool-off" num="02">
              Stage 1: Cool off before you draft
            </NumberedHeading>

            <InShort>
              let the emotional reaction run its course in private, and write
              only after it has.
            </InShort>

            <p className={`${P} mt-5`}>
              Studies of emotion regulation draw a line between strategies that
              act early, by changing how you appraise a situation, and those
              that act late, by suppressing a reaction already in motion.
              Reappraisal usually works better than suppression{" "}
              <Cite n={4} />. In practice, that means giving yourself room to
              read a harsh comment as information about the manuscript rather
              than a verdict on you.
            </p>

            <p className={`${P} mt-4`}>
              Distanced self-talk is one technique that&apos;s easy to try. In
              experiments, people who reflected on a stressful situation using
              their own name or a non-first-person perspective showed better
              regulation than those who used &ldquo;I&rdquo; <Cite n={5} />.
              When a review comes in, you could write privately: &ldquo;What is
              the reviewer actually asking Alex to change?&rdquo; Odd as it
              sounds, that small bit of distance lets you read the comment as a
              task.
            </p>

            <p className={`${P} mt-4`}>
              Some habits that work for many people, offered as ideas to try
              and adapt:
            </p>

            <BulletList
              items={[
                <>
                  <strong>Two reads.</strong> The first read is purely for
                  feeling: read it, react, and say whatever you like to a
                  trusted colleague.
                </>,
                <>
                  <strong>A waiting rule.</strong> Don&apos;t write any reply
                  text for at least a day after the decision email, longer if
                  the deadline allows, and use that time to read, not to
                  answer.
                </>,
                <>
                  <strong>A private venting document.</strong> Write every
                  reactive sentence you want to write, close the file, and
                  never include it. That makes the feeling visible and keeps it
                  out of the letter.
                </>,
              ]}
            />

            <Figure
              src="/blogs/fig84.png"
              alt="A suggested sequence for a whole revision, from the first read and cooling off through triage, drafting, and an outside check"
              width={1156}
              height={594}
              maxW="max-w-2xl"
              caption="Figure 1. A suggested sequence for the whole revision, from the first read to the outside check."
            />

            <ExperienceNote>
              <p>
                Over time, I have learned that responding to a difficult
                editorial decision requires patience rather than an immediate
                reaction. When I receive a demanding set of reviewer comments
                or a decision that requires substantial revisions, I prefer not
                to start drafting responses straight away. I first read the
                comments carefully, identify the major technical concerns, and
                give myself some time to process the feedback.
              </p>
              <p>
                Discussing difficult comments with research collaborators also
                helps me maintain perspective, particularly when reviewers
                question numerical accuracy, model assumptions, or the
                interpretation of physical results. A second opinion often
                helps distinguish between genuine methodological weaknesses and
                issues that can be resolved through clearer explanations. I
                generally find it more productive to begin drafting after
                reviewing the comments with a clear mind. This approach helps
                me maintain a professional tone and focus on improving the
                manuscript rather than defending my initial reaction.
              </p>
            </ExperienceNote>

            {/* 03 */}
            <NumberedHeading id="triage" num="03">
              Stage 2: Triage every comment
            </NumberedHeading>

            <InShort>
              not all comments deserve the same kind of answer, and sorting
              them first keeps the tone steady.
            </InShort>

            <p className={`${P} mt-5`}>
              Copy every comment into a working document, one per row, and give
              each a category. Figure 2 gives a decision path, and Table 1
              lists the types that come up most often with a suggested approach
              for each. Note that a misunderstanding is not the reviewer&apos;s
              failing. If a careful, well-meaning reader misread you, the text
              was ambiguous, and that is worth fixing. Authors writing in a
              second language sometimes find reviewers attributing a weak
              argument to a weak understanding when the problem is phrasing{" "}
              <Cite n={6} />, so make the clarification explicit.
            </p>

            <Figure
              src="/blogs/fig85.png"
              alt="A decision path for each reviewer comment, leading to a correction, a clarification, an extra analysis, an explanation of a constraint, or a courteous decline, with a note on conflicting and hostile comments"
              width={1187}
              height={1302}
              maxW="max-w-lg"
              caption="Figure 2. A decision path for each reviewer comment. The grey note covers conflicting and hostile comments."
            />

            <DataTable
              caption="Table 1. Types of reviewer comment and how to answer them"
              headers={["Type", "What it looks like", "Approach"]}
              rows={commentTypeRows}
              minWidth={720}
            />

            <p className={P}>
              Citation demands need a separate note. Studies of coercive
              citation have described cases in which editors or reviewers
              pressed authors to cite particular papers or journals without
              scientific justification <Cite n={7} />. Add a reference when it
              improves the paper. When a request looks like it serves the
              requester more than the reader, explain politely why you did not
              add it, and, if it persists, tell the editor.
            </p>

            {/* 04 */}
            <NumberedHeading id="letter" num="04">
              Stage 3: Write the response letter
            </NumberedHeading>

            <InShort>
              an organised, complete, courteous letter makes the editor&apos;s
              job easy and the reviewers&apos; second read generous.
            </InShort>

            <p className={`${P} mt-5`}>
              Practical guidance on response letters is consistent on
              structure. Respond to every point, quote each comment, state
              clearly what you did, and make it easy for the reviewer to find
              the change <Cite n={8} />. Figure 3 shows the four-part pattern
              for each comment.
            </p>

            <Figure
              src="/blogs/fig86.png"
              alt="The anatomy of a single response entry: quote the comment, acknowledge it, act or explain, and locate the change"
              width={1156}
              height={871}
              maxW="max-w-2xl"
              caption="Figure 3. The anatomy of a single response entry."
            />

            <SubHeading>The cover note to the editor</SubHeading>

            <p className={`${P} mt-4`}>
              Begin with a short note to the editor, separate from the
              point-by-point reply. Thank the reviewers, summarise the main
              changes in a few sentences, and mention any places where you
              disagreed and why. If reviewers gave conflicting advice, or a
              comment was inappropriate, say so briefly and ask for guidance.
              The editor makes the decision, and a clear summary makes it
              easier to decide in your favour.
            </p>

            <SubHeading>The point-by-point reply</SubHeading>

            <div className="my-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-5 text-[14px] leading-[1.8] text-slate-700">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-900">
                Reviewer 2, Comment 3
              </p>
              <p className="italic">
                &ldquo;The robustness of the main effect to the choice of
                baseline is unclear.&rdquo;
              </p>
              <p className="pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-900">
                Response
              </p>
              <p>
                We thank the reviewer for this point. We repeated the analysis
                with three alternative baselines (new Supplementary Table S4).
                The main effect is directionally unchanged, although the
                estimate is smaller under baseline C. We now report this in the
                Results (p. 9, lines 212–220) and discuss the dependence on
                baseline choice as a limitation (p. 14, lines 301–306). The
                updated scripts are in the archive (release v1.2).
              </p>
            </div>

            <p className={P}>
              Table 2 shows how to turn reactive first drafts into professional
              replies. The pattern is the same each time. Drop the accusation,
              keep the point, add the evidence, and show the change.
            </p>

            <DataTable
              caption="Table 2. From reactive draft to professional reply"
              headers={[
                "Reactive first draft",
                "Why it fails",
                "Professional version",
              ]}
              rows={replyRows}
              minWidth={760}
            />

            <ExperienceNote>
              <p>
                During my research experience in computational fluid dynamics,
                I have encountered situations where reviewer suggestions
                required changes that I did not consider scientifically
                necessary. For example, a reviewer may question the suitability
                of a numerical approach or request additional computational
                comparisons without sufficiently considering the assumptions
                and scope of the mathematical model. In such situations, I
                believe that disagreement should be supported by technical
                reasoning rather than personal opinion.
              </p>
              <p>
                My approach is to acknowledge the reviewer&apos;s concern,
                explain the mathematical or physical basis of my original
                choice, and support the explanation with relevant equations,
                numerical results, convergence checks, or published
                methodological evidence. I also consider whether the manuscript
                needs clarification, even when the original approach remains
                appropriate. This experience has taught me that respectfully
                challenging a comment is sometimes necessary, but the
                explanation must remain objective, precise, and supported by
                evidence.
              </p>
            </ExperienceNote>

            {/* 05 */}
            <NumberedHeading id="disagree" num="05">
              Disagreeing without damage
            </NumberedHeading>

            <InShort>
              concede what you can, rebut what you must, and always show the
              evidence.
            </InShort>

            <BulletList
              items={[
                <>
                  <strong>Concede early where the reviewer is right.</strong>{" "}
                  It builds credibility for the points on which you stand firm.
                </>,
                <>
                  <strong>Rebut with evidence.</strong> A new analysis, a
                  citation, or a clarified passage persuades. A statement of
                  confidence does not.
                </>,
                <>
                  <strong>Offer a middle path.</strong> If you cannot do what a
                  reviewer asks, propose the nearest feasible alternative and
                  add the limitation to the text.
                </>,
                <>
                  <strong>Never use sarcasm or comparison.</strong> Do not set
                  one reviewer against another. If they conflict, say so
                  neutrally and ask the editor.
                </>,
                <>
                  <strong>Respond to substance in a hostile review.</strong>{" "}
                  Answer the scientific point as if it had been put politely.
                  Keep your reaction in the venting document. If the language
                  was unprofessional, mention it to the editor briefly and
                  factually. COPE&apos;s guidance on the ethical conduct of
                  peer review sets out what reviewers are expected to do{" "}
                  <Cite n={9} />.
                </>,
              ]}
            />

            <SubHeading>When to appeal or withdraw</SubHeading>

            <p className={`${P} mt-4`}>
              An appeal is not a second round of disagreement. Many journals
              accept appeals only on defined grounds, such as a factual error
              that changed the outcome, a procedural problem, or a conflict of
              interest, and policies differ, so read the journal&apos;s own. If
              the decision rested on a reviewer&apos;s mistake that you can
              show with evidence, a short and polite appeal that sticks to the
              facts is reasonable. If the objection is only that you disagree,
              revising and resubmitting elsewhere is usually faster and likelier
              to succeed. Take the useful comments with you, because they will
              probably be raised again. When you do choose a new journal, our
              workflow for{" "}
              <Int href="/blog/us-q1-journal-publishing-guide">
                publishing in US-based Q1 journals
              </Int>{" "}
              explains what editors and reviewers there expect.
            </p>

            <ExperienceNote>
              <p>
                In my research on non-Newtonian fluid models and computational
                heat transfer, I have come to appreciate that reviewers
                sometimes identify weaknesses that are not immediately apparent
                during manuscript preparation. A particularly important type of
                criticism concerns the interpretation and validation of
                numerical results. It is possible to obtain consistent
                computational solutions while overlooking the need to explain
                their physical significance or establish the reliability of the
                numerical procedure more clearly. Such observations have
                encouraged me to examine my assumptions more critically and
                strengthen the discussion of numerical findings.
              </p>
              <p>
                Addressing these concerns can involve improving the explanation
                of governing equations, clarifying model limitations, or
                providing additional validation. This has changed how I
                approach peer-review comments. I no longer evaluate criticism
                solely by how difficult it is to address; instead, I consider
                whether it exposes something that could make the research more
                rigorous, transparent, and scientifically convincing.
              </p>
            </ExperienceNote>

            {/* 06 */}
            <NumberedHeading id="revision" num="06">
              Managing the revision itself
            </NumberedHeading>

            <InShort>
              most delay comes from disorganization, not from difficulty.
            </InShort>

            <BulletList
              items={[
                <>
                  <strong>Keep one tracking document.</strong> One row per
                  comment, with the category, the action, the status, and the
                  location of the change.
                </>,
                <>
                  <strong>Control versions.</strong> Keep a clean version and a
                  tracked-changes version, and make sure that the response
                  letter refers to the clean one.
                </>,
                <>
                  <strong>Update the archive.</strong> New analyses belong in
                  the data and code repository under a new tagged release, and
                  the manuscript should cite the updated identifier.
                </>,
                <>
                  <strong>Ask for more time early.</strong> If a requested
                  analysis cannot be done within the deadline, write to the
                  editor before the deadline passes, not after.
                </>,
                <>
                  <strong>Reread the whole manuscript.</strong> Changes in one
                  section often create inconsistencies in another, and
                  reviewers notice them.
                </>,
              ]}
            />

            {/* 07 */}
            <NumberedHeading id="ai" num="07">
              Using AI tools while drafting your response
            </NumberedHeading>

            <InShort>
              AI can help with phrasing, but it should not make decisions or
              see unpublished material.
            </InShort>

            <p className={`${P} mt-5`}>
              AI tools are tempting for softening tone. Used carefully, they
              can help. Three cautions apply. First, your unpublished
              manuscript and data are still confidential, so do not paste them
              into a public tool. Second, a tool asked to make a reply
              &ldquo;more polite&rdquo; can also weaken or change a scientific
              claim, so read every edit against the original. Third, language
              models can invent references, and a study of one chatbot found
              fabricated and erroneous citations in a substantial share of its
              output <Cite n={11} />. Verify every reference you add in
              response to a reviewer. Publisher and editorial body guidance
              asks authors to disclose AI use in preparing a submission and to
              remain fully responsible for the content <Cite n={10} />. Check
              whether your journal&apos;s policy extends to the response stage,
              and keep the decisions about science human. For a wider view of
              where AI helps and where it fails in research, see our guide to{" "}
              <Int href="/blog/ai-in-scientific-research">
                AI in scientific research
              </Int>
              .
            </p>

            {/* 08 */}
            <NumberedHeading id="checklist" num="08">
              Pre-send checklist
            </NumberedHeading>

            <InShort>
              a final audit that catches the errors that annoy editors most.
            </InShort>

            <CheckTable />

            {/* 09 */}
            <NumberedHeading id="lessons" num="09">
              Your own lessons
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              The strategy above is a framework. Your habits, field, and
              relationships with co-authors will shape how it works for you.
              The most useful part of any article on this topic is often the
              part written from experience.
            </p>

            <ExperienceNote>
              <p>
                Based on my experience with peer-reviewed publications in
                applied mathematics and computational fluid dynamics, I would
                offer the following three pieces of advice to a colleague
                preparing their first major revision:
              </p>
              <ol className="list-decimal space-y-2 pl-5 not-italic">
                <li>
                  <strong>Do not take criticism personally.</strong> Avoid
                  interpreting critical comments as a rejection of your
                  research. Instead, focus on the scientific issues raised by
                  the reviewers and consider how their observations might
                  improve the manuscript.
                </li>
                <li>
                  <strong>Respond with evidence and clarity.</strong> Address
                  every reviewer comment systematically. Support your
                  explanations with mathematical reasoning, numerical results,
                  relevant references, or additional validation rather than
                  relying on general statements.
                </li>
                <li>
                  <strong>Never respond emotionally.</strong> If a comment
                  seems unfair or a co-author wants to send an angry reply,
                  take time to reconsider the criticism. Replace emotional
                  language with objective, technically supported arguments.
                </li>
              </ol>
              <p>
                One habit that has significantly improved my approach is
                preparing a separate response document in which each reviewer
                comment is followed by a specific answer and the corresponding
                manuscript changes. This practice makes the revision process
                more organised, transparent, and professionally consistent.
              </p>
            </ExperienceNote>

            {/* 10 */}
            <NumberedHeading id="limits" num="10">
              What this article cannot settle
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              It cannot tell you how a particular editor will weigh your
              response, and journals differ in their processes, deadlines, and
              appeal rules, which govern in each case. The techniques for
              managing emotion are drawn from general psychology research and
              are suggestions, not a guarantee. A strong response cannot rescue
              a paper with a fundamental flaw, but a poor one can sink a sound
              paper. The reliable advice is old: read the comments carefully,
              answer every one, and let the evidence do the arguing.
            </p>

            {/* FAQ */}
            <NumberedHeading id="faq" num="11">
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
                A good response is one part of publishing. Continue with the
                rest of the Knowledge Library for structure, formatting, and
                journal selection.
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
                Entries marked &ldquo;No DOI assigned&rdquo; are guidance
                documents cited by URL. Confirm all links and DOIs at the
                source before citing.
              </p>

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
              <li><Link href={SLUG} className="transition hover:text-white">Peer Review Response Strategy</Link></li>
              <li><Link href="/blog/paper-rejection-reasons" className="transition hover:text-white">Why Manuscripts Get Rejected</Link></li>
              <li><Link href="/blog/structure-q1-journal-paper-pass-desk-review" className="transition hover:text-white">Structure a Q1 Paper for Desk Review</Link></li>
              <li><Link href="/blog/us-q1-journal-publishing-guide" className="transition hover:text-white">Publishing in US-Based Q1 Journals</Link></li>
              <li><Link href="/blog/ai-in-scientific-research" className="transition hover:text-white">AI in Scientific Research</Link></li>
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