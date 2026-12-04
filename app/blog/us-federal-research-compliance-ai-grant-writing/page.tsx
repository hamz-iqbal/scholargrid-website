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
  ShieldAlert,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* SEO: metadata, FAQs and structured data                             */
/* ------------------------------------------------------------------ */

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://scholargrid.org"
).replace(/\/$/, "");

const SLUG = "/blog/ai-hallucinations-data-privacy-grant-compliance-checklist";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const TITLE =
  "AI Hallucinations and Data Privacy in Federal Grant Proposals: A Compliance Checklist for NIH and NSF";
const DESCRIPTION =
  "Two different compliance problems hide inside one habit: AI output that sounds right but isn't, and proposal data typed into a tool nobody vetted. A working checklist for NIH and NSF submissions.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "AI hallucinations grant proposal",
    "NIH generative AI policy",
    "NSF generative AI disclosure",
    "research compliance checklist AI",
    "AI data privacy research",
    "NOT-OD-25-132",
    "grant writing AI disclosure statement",
    "research misconduct AI",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "ScholarGrid",
    title: `${TITLE} | ScholarGrid`,
    description: DESCRIPTION,
    publishedTime: "2026-12-04T00:00:00Z",
    modifiedTime: "2026-12-04T00:00:00Z",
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
    q: "Is using AI to write a federal grant proposal against the rules?",
    a: "Not by itself. Neither NIH nor NSF bans applicants from using generative AI to draft or edit a proposal. NIH will not treat text that was substantially AI-generated as original to the applicant, and NSF asks applicants to state the extent and nature of generative AI use in the Project Description. The line is originality and disclosure, not use.",
  },
  {
    q: "Can I upload my preliminary data to a chatbot to help write the Significance section?",
    a: "Treat that as a data-handling decision, not a drafting shortcut. Unpublished data, participant-level information, and controlled-access datasets were not covered by the consent or data use agreement you have in hand, and once the text leaves your institution's systems you generally cannot get it back. Generalize the prompt, or use a tool your institution has vetted on contract terms that address training and retention.",
  },
  {
    q: "What counts as a hallucination versus a real citation problem?",
    a: "A fabricated reference is a citation to a paper that does not exist. A subtler failure is a real, existing paper cited for a claim it does not actually support, or cited correctly but with an overstated verb. Checking that a DOI resolves only catches the first kind. Reading the cited passage is the only way to catch the other two.",
  },
  {
    q: "Does a low AI-detector score prove a proposal is compliant?",
    a: "No. Detection tools are known to misclassify text from non-native English writers as AI-generated, so a score is not a reliable compliance signal in either direction. A timestamped record of drafts, AI-use logs, and a claims ledger is a steadier answer if the originality of a proposal is ever questioned.",
  },
  {
    q: "Where should the AI disclosure statement go?",
    a: "Follow the solicitation. NSF's guidance points to the Project Description. NIH does not currently have a dedicated field, so the standard of originality in NOT-OD-25-132 applies instead. Confirm placement with your office of sponsored programs before submission, since both sponsors cap what their supplementary sections may contain.",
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
      datePublished: "2026-12-04",
      dateModified: "2026-12-04",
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
          name: "AI Hallucinations and Data Privacy Compliance Checklist",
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
  { id: "two-problems", title: "Two problems, one habit" },
  { id: "sponsors", title: "What federal sponsors have said" },
  { id: "hallucinations", title: "How hallucinations get in" },
  { id: "privacy", title: "Where privacy breaks down" },
  { id: "detection", title: "Detection is not a safety net" },
  { id: "checklist", title: "The checklist" },
  { id: "disclosure", title: "Documenting and disclosing" },
  { id: "limits", title: "What this can't do" },
  { id: "faq", title: "FAQs" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/nsf-nih-ai-research-proposal-compliance-guide-2027",
    title: "NSF & NIH AI Research Proposal Compliance Guide (2027)",
    text: "A fuller walk-through of agency-by-agency generative AI rules for applicants.",
  },
  {
    href: "/blog/ai-literature-review-q1-rejection",
    title: "AI Literature Review and Q1 Rejection",
    text: "How unchecked AI-assisted citations get manuscripts desk-rejected.",
  },
  {
    href: "/blog/best-ai-tools-for-literature-review",
    title: "Best AI Tools for Literature Review",
    text: "Tools for paper discovery and faster background reading, used with a verification habit.",
  },
  {
    href: "/blog/ai-in-scientific-research",
    title: "AI in Scientific Research",
    text: "Where AI helps, where it fails, and how to use it responsibly.",
  },
];

/* ------------------------------------------------------------------ */
/* Template data: disclosure statement and checklist tables            */
/* ------------------------------------------------------------------ */

const DISCLOSURE_TEMPLATE = `Generative AI tools (<tool name and version>) were used during preparation of this proposal for <specific purpose, e.g. language editing of investigator-written text>. All hypotheses, aims, study design, and scientific claims originate with the investigators. No confidential, participant-level, or controlled-access data were entered into these tools. All citations and factual claims were verified by the investigators against primary sources.`;

const DISCLOSURE_HREF = `data:text/plain;charset=utf-8,${encodeURIComponent(
  DISCLOSURE_TEMPLATE
)}`;

type FailureRow = [type: string, looksLike: string, whySlips: string, control: string];

const failureRows: FailureRow[] = [
  [
    "Fabricated reference",
    "Plausible authors, journal, and year for a paper that does not exist.",
    "Looks right at a glance. Fails only when someone looks it up.",
    "Retrieve every reference from a database or the publisher page. Never from model output.",
  ],
  [
    "Real paper, wrong claim",
    "The paper exists but does not say what the sentence attributes to it.",
    "Passes any DOI or PubMed check. This is the failure that lookups miss.",
    "Read the relevant passage. Record the page, table, or figure.",
  ],
  [
    "Right claim, wrong detail",
    "Correct paper, but the number, population, or direction of effect is off.",
    "Needs the full text to catch.",
    "Check each figure against the paper's own table or abstract.",
  ],
  [
    "Superseded or retracted source",
    "A genuine paper that has been retracted, corrected, or overtaken.",
    "Existence checks still pass.",
    "Check the publisher page and retraction notices before citing.",
  ],
  [
    "Invented standard or policy",
    "A reporting guideline, repository rule, or sponsor requirement that does not exist or has changed.",
    "Sounds authoritative and is rarely questioned.",
    "Confirm against the issuing body's own document.",
  ],
  [
    "Overstated preliminary results",
    "\u201CSuggests\u201D becomes \u201Cdemonstrates.\u201D Pilot data are described as validation.",
    "No new fact appears, so nothing looks wrong.",
    "Compare every verb against the figure. Investigators own the strength of each claim.",
  ],
];

type CheckRow = [check: string, confirm: string, evidence: string];

const beforeDrafting: CheckRow[] = [
  [
    "Rules in force",
    "Read the sponsor notice, the PAPPG or NIH Grants Policy Statement edition, the solicitation, and your institution's AI policy for your due date.",
    "Dated copies or links in the project folder",
  ],
  [
    "Approved tools",
    "Confirm which tools your institution permits and on what contract terms.",
    "Written confirmation from IT or sponsored programs",
  ],
  [
    "Data classification",
    "Label each dataset and document as public, internal, restricted, or controlled.",
    "One-page data map",
  ],
  [
    "Agreements",
    "Check DUAs, MTAs, IRB protocols, and industry contracts for AI or third-party disclosure clauses.",
    "Clause references noted",
  ],
];

const whileDrafting: CheckRow[] = [
  [
    "Origination",
    "Investigators write the hypothesis, aims, and design before any AI contact.",
    "Dated first draft",
  ],
  [
    "Prompt discipline",
    "No confidential, participant, or third-party material in an unapproved tool. Abstract instead.",
    "Prompt log",
  ],
  [
    "Scope of use",
    "AI limited to editing, critique, and code assistance. No new aims, claims, data, or results.",
    "AI use log: tool, version, date, purpose, sections",
  ],
  [
    "Reference retrieval",
    "Every reference is pulled from a database or publisher page, never from model output.",
    "Reference manager library with DOIs",
  ],
];

const beforeSubmission: CheckRow[] = [
  [
    "Claim ledger",
    "Every factual claim and citation in Aims, Summary, Significance, and Approach is listed.",
    "Completed ledger",
  ],
  [
    "Existence, support, currency",
    "Each source exists, supports the claim as worded, and has not been retracted or superseded.",
    "Verifier initials, date, page or table",
  ],
  [
    "Numbers",
    "Each statistic traces to the primary source or to the team's own data.",
    "Source noted in the ledger",
  ],
  [
    "Preliminary data",
    "Text, figures, and source files agree, and the verbs match the strength of the evidence.",
    "Reconciliation note",
  ],
  [
    "Independent check",
    "A second person verifies the ledger for the highest-risk sections.",
    "Second verifier's sign-off",
  ],
  [
    "Third-party documents",
    "Biosketches, letters of support, and facilities text are accurate, and letters come from their signatories.",
    "Source emails or signed copies",
  ],
  [
    "Disclosure wording",
    "Statement agreed with sponsored programs and placed only where the solicitation permits.",
    "Approved wording",
  ],
  [
    "Attestation",
    "PI attests to origination and verification, and the AOR certification is reviewed.",
    "Signed attestation",
  ],
  [
    "Archive",
    "Log, ledger, and disclosure filed with the proposal record.",
    "Retention location noted",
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

/** Large numbered section heading (consistent with the extraction-matrix guide) */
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

/** First-person experience / warning note */
function FieldNote({
  title,
  children,
  tone = "insight",
}: {
  title: string;
  children: React.ReactNode;
  tone?: "insight" | "warning";
}) {
  const isWarning = tone === "warning";
  return (
    <aside
      className={`my-7 rounded-r-xl border-l-4 px-5 py-5 sm:px-6 ${
        isWarning
          ? "border-amber-600 bg-amber-50/70"
          : "border-blue-800 bg-blue-50/70"
      }`}
    >
      <p
        className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] ${
          isWarning ? "text-amber-900" : "text-blue-900"
        }`}
      >
        {isWarning ? (
          <ShieldAlert size={14} aria-hidden="true" />
        ) : (
          <Lightbulb size={14} aria-hidden="true" />
        )}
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

/** Simple two/three-column check table used for the checklist stages */
function CheckTable({ rows }: { rows: CheckRow[] }) {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-blue-950 text-white">
              <th scope="col" className="px-4 py-3.5 font-semibold">
                Check
              </th>
              <th scope="col" className="px-4 py-3.5 font-semibold">
                What to confirm
              </th>
              <th scope="col" className="px-4 py-3.5 font-semibold">
                Evidence to keep
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={row[0]}
                className={`border-b border-slate-100 align-top ${
                  rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                }`}
              >
                <td className="px-4 py-3 font-semibold text-slate-900">
                  ☐ {row[0]}
                </td>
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
  );
}

/* ------------------------------------------------------------------ */
/* Article body                                                        */
/* ------------------------------------------------------------------ */

const referenceList: React.ReactNode[] = [
  <>
    Ji, Z., Lee, N., Frieske, R., et al. (2023). Survey of hallucination in
    natural language generation. <i>ACM Computing Surveys, 55</i>(12).{" "}
    <Ext href="https://doi.org/10.1145/3571730">
      https://doi.org/10.1145/3571730
    </Ext>
  </>,
  <>
    Walters, W. H., &amp; Wilder, E. I. (2023). Fabrication and errors in the
    bibliographic citations generated by ChatGPT. <i>Scientific Reports, 13</i>,
    14045.{" "}
    <Ext href="https://doi.org/10.1038/s41598-023-41032-5">
      https://doi.org/10.1038/s41598-023-41032-5
    </Ext>
  </>,
  <>
    Alkaissi, H., &amp; McFarlane, S. I. (2023). Artificial hallucinations in
    ChatGPT: Implications in scientific writing. <i>Cureus, 15</i>(2), e35179.{" "}
    <Ext href="https://doi.org/10.7759/cureus.35179">
      https://doi.org/10.7759/cureus.35179
    </Ext>
  </>,
  <>
    National Institutes of Health. (2023). <i>NOT-OD-23-149: The use of
    generative artificial intelligence technologies is prohibited for the NIH
    peer review process.</i>{" "}
    <Ext href="https://grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html">
      grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html
    </Ext>{" "}
    (No DOI assigned.)
  </>,
  <>
    National Institutes of Health. (2025). <i>NOT-OD-25-132: Supporting
    fairness and originality in NIH research applications.</i>{" "}
    <Ext href="https://grants.nih.gov/grants/guide/notice-files/NOT-OD-25-132.html">
      grants.nih.gov/grants/guide/notice-files/NOT-OD-25-132.html
    </Ext>{" "}
    (No DOI assigned.)
  </>,
  <>
    National Science Foundation. (2023). <i>Notice to research community: Use
    of generative artificial intelligence technology in the NSF merit review
    process.</i> Available at nsf.gov. (No DOI assigned.)
  </>,
  <>
    Public Health Service Policies on Research Misconduct, 42 C.F.R. Part 93.
    (No DOI assigned.)
  </>,
  <>
    National Science Foundation. Research Misconduct, 45 C.F.R. Part 689. (No
    DOI assigned.)
  </>,
  <>
    National Institutes of Health. <i>NOT-OD-25-081</i> and related notices on
    protecting controlled-access human genomic data when using generative AI
    tools. NIH Guide for Grants and Contracts. (No DOI assigned. Confirm the
    notice number and current text on the NIH Guide.)
  </>,
  <>
    National Institute of Standards and Technology. (2024). <i>Artificial
    Intelligence Risk Management Framework: Generative Artificial Intelligence
    Profile</i> (NIST AI 600-1).{" "}
    <Ext href="https://doi.org/10.6028/NIST.AI.600-1">
      https://doi.org/10.6028/NIST.AI.600-1
    </Ext>
  </>,
  <>
    Carlini, N., Tramèr, F., Wallace, E., et al. (2021). Extracting training
    data from large language models. <i>Proceedings of the 30th USENIX
    Security Symposium.</i>{" "}
    <Ext href="https://doi.org/10.48550/arXiv.2012.07805">
      https://doi.org/10.48550/arXiv.2012.07805
    </Ext>{" "}
    (preprint DOI)
  </>,
  <>
    Rocher, L., Hendrickx, J. M., &amp; de Montjoye, Y.-A. (2019). Estimating
    the success of re-identifications in incomplete datasets using generative
    models. <i>Nature Communications, 10</i>, 3069.{" "}
    <Ext href="https://doi.org/10.1038/s41467-019-10933-3">
      https://doi.org/10.1038/s41467-019-10933-3
    </Ext>
  </>,
  <>
    Protection of Human Subjects (Common Rule), 45 C.F.R. Part 46. (No DOI
    assigned.)
  </>,
  <>
    Health Insurance Portability and Accountability Act Privacy Rule, 45
    C.F.R. Parts 160 and 164. (No DOI assigned.)
  </>,
  <>
    Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., &amp; Zou, J. (2023). GPT
    detectors are biased against non-native English writers. <i>Patterns,
    4</i>(7), 100779.{" "}
    <Ext href="https://doi.org/10.1016/j.patter.2023.100779">
      https://doi.org/10.1016/j.patter.2023.100779
    </Ext>
  </>,
  <>
    National Institute of Standards and Technology. (2023). <i>Artificial
    Intelligence Risk Management Framework (AI RMF 1.0)</i> (NIST AI 100-1).{" "}
    <Ext href="https://doi.org/10.6028/NIST.AI.100-1">
      https://doi.org/10.6028/NIST.AI.100-1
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
                Research Compliance
              </span>
            </nav>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Research Compliance
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                AI &amp; Data Privacy
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-04">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Clock size={14} aria-hidden="true" />
                14 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              AI Hallucinations and Data Privacy in Federal Grant Proposals: A
              Compliance Checklist for NIH and NSF
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-blue-100/90 sm:text-lg sm:leading-8">
              Two compliance problems hide inside the same habit: polished AI
              text that isn&apos;t traceable to a source, and proposal data
              typed into a system nobody vetted. A working checklist, built
              from what NIH, NSF, and NIST have actually published.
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
                    Research Compliance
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
                    <strong>Hallucination and data exposure</strong> are
                    different problems with different mechanisms. Fixing one
                    habit won&apos;t fix the other.
                  </>,
                  <>
                    Checking that a citation <em>exists</em> is not enough.
                    The costlier failure is a real paper cited for a claim it
                    doesn&apos;t support.
                  </>,
                  <>
                    Neither NIH nor NSF bans AI use outright. Both ask for{" "}
                    <strong>originality and disclosure</strong>, not silence.
                  </>,
                ]}
              />
            </section>

            {/* Introduction */}
            <div id="two-problems" className="scroll-mt-28">
              <p className={P}>
                Imagine a common scenario. A postdoc is working late on an NIH
                proposal. She feeds some preliminary data into a chatbot and
                asks it to redraft a more compelling Significance section. She
                gets back a polished paragraph that references four papers.
                She cannot locate two of them. The third, once she opens it,
                reports findings quite different from those in the sentence.
                In ten minutes she has inadvertently created two compliance
                issues, and most guidance on AI and grant writing lumps them
                together.
              </p>

              <p className={`${P} mt-4`}>
                The first issue is the output of the tool: text that sounds
                plausible but is inaccurate. The second is the input: data,
                participant information, or another person&apos;s unpublished
                confidential material uploaded to a system outside the control
                of the university. The two involve different mechanisms,
                different regulatory frameworks and different levels of
                control. Master one and the other can still catch you out.
              </p>

              <p className={`${P} mt-4`}>
                The first is the more familiar one. Language models output text
                that is plausible but not traceable to an authoritative
                source, an instance of what the machine learning literature
                calls hallucination <Cite n={1} />. In tasks involving
                bibliographies this produces citations that appear valid but
                do not exist <Cite n={2} />, and the phenomenon has also been
                documented specifically in scientific writing <Cite n={3} />.
                This article reviews what the federal sponsors have said so
                far and then offers a working checklist you can adapt to your
                own submission. For a fuller agency-by-agency breakdown of
                what counts as compliant use, see our{" "}
                <Int href="/blog/nsf-nih-ai-research-proposal-compliance-guide-2027">
                  NSF and NIH AI research proposal compliance guide
                </Int>
                .
              </p>

              <p className={`${P} mt-4`}>
                My own work has led me to the conclusion that the biggest
                danger of using AI for research writing is not always a
                clearly wrong answer. More commonly, it is a sentence that
                sounds so natural and fits the flow of the scientific argument
                so well that there is almost no instinct to challenge it. AI
                can improve the sequencing of an argument or the explanation
                of a difficult concept, yet its sentences must always be
                cross-checked against primary sources, particularly when they
                contain data, methods or citations. My own practice is that AI
                use is acceptable if its output helps communicate scientific
                thought, but the primary source always stays paramount. The
                same attitude applies to data. Preliminary, unpublished and
                proprietary data need the same circumspection before any of it
                is entered into an AI tool.
              </p>
            </div>

            {/* 01 */}
            <NumberedHeading id="sponsors" num="01">
              What federal sponsors have actually said
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Policy here has evolved swiftly and is still evolving, so
              consider what follows a chart of primary documents and verify
              the applicable version of each at the time you apply. The most
              prominent rules concern peer review. NIH&apos;s peer review
              policy states that reviewers must not use generative AI tools to
              assist with application assessment or to generate review text{" "}
              <Cite n={4} />, and NSF&apos;s guidance to reviewers includes
              not submitting proposal material to generative AI tools that the
              agency has not authorized <Cite n={6} />. These policies apply to
              reviewers rather than applicants, but they show an approach of
              treating proposal material as sensitive data that should not be
              given to AI tools.
            </p>

            <p className={`${P} mt-4`}>
              The more important document for applicants is NIH notice
              NOT-OD-25-132 on fairness and originality <Cite n={5} />. It does
              not prohibit the use of AI. It states that NIH will not regard
              any application, or part of one, that has been substantially
              generated by AI as original to the applicant. It mentions that
              detection tools could be deployed, and it notes that AI use
              found after an award can lead to NIH action, including referral
              of the case to a research-misconduct official for review. It
              also sets a limit of six applications per PI per calendar year.
              NSF, in contrast, has issued a notice <Cite n={6} /> that is
              milder in tone. It simply asks that the Project Description
              state the extent and nature of generative AI use.
            </p>

            <p className={`${P} mt-4`}>
              Below these notices sit the older requirements that AI does not
              alter. Fabrication, falsification, and plagiarism are defined as
              research misconduct in the PHS rule <Cite n={7} /> and the NSF
              rule <Cite n={8} />, whether the false statement was entered by
              a human or generated by a model. The submitting organization
              stands behind the truth of what it files, and &ldquo;a tool did
              it&rdquo; will not be accepted as an excuse by the certification
              process. On the data side, NIH has also posted notices
              restricting generative AI use on controlled-access human
              genomic data <Cite n={9} />. If you are using such data, review
              the notice and your data use certification before any tool
              touches it.
            </p>

            {/* 02 */}
            <NumberedHeading id="hallucinations" num="02">
              How hallucinations get into a proposal
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Common advice is to verify that references exist. That is
              necessary, but it is not sufficient. Even more harmful are the
              failures that are good enough to pass an existence check.
              NIST&apos;s generative AI profile calls such outputs
              confabulations and lists them among the core risks of the
              technology <Cite n={10} />. It is useful to separate these
              failure modes in a grant proposal, because each demands a
              different control.
            </p>

            <div className="my-7">
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Six ways AI-generated hallucinations slip into a
                      proposal, and how to catch each one
                    </caption>
                    <thead>
                      <tr className="bg-blue-950 text-white">
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Failure type
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          What it looks like
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Why it slips through
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Control
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {failureRows.map((row, rowIndex) => (
                        <tr
                          key={row[0]}
                          className={`border-b border-slate-100 align-top ${
                            rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                          }`}
                        >
                          <td className="px-4 py-3 font-semibold text-slate-900">
                            {row[0]}
                          </td>
                          <td className="px-4 py-3 leading-relaxed text-slate-600">
                            {row[1]}
                          </td>
                          <td className="px-4 py-3 leading-relaxed text-slate-600">
                            {row[2]}
                          </td>
                          <td className="px-4 py-3 leading-relaxed text-slate-600">
                            {row[3]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
                Table 1. Six failure modes behind AI-assisted citation
                problems, and the control that catches each one.
              </p>
            </div>

            <p className={P}>
              Two rows in that table deserve extra attention. A DOI that
              resolves and a title that matches will pass every mechanical
              check, even when the paper does not actually support the
              sentence attached to it. Only a close reading will detect that
              discrepancy. The quiet failure, an overclaim on preliminary
              results, rarely involves a fabricated fact at all. A language
              model asked to improve a piece of text will often replace a
              cautious verb with a stronger one. A reviewer who sees
              &ldquo;demonstrates&rdquo; attached to a modest pilot dataset
              will not blame the model. They will find fault with the
              authors&apos; judgment.
            </p>

            <p className={`${P} mt-4`}>
              Location matters as well. Specific Aims (NIH) and the Project
              Summary and Overview (NSF) are read first, so an error in them
              damages the entire application. Significance sections that rely
              heavily on citations and statistics, and Rigor or Data
              Management sections where AI may generate plausible-sounding
              descriptions of standards and data repositories, also deserve
              attention. A handy tool for all of this is a claims ledger: a
              simple spreadsheet in which every factual claim and citation is
              logged, along with its origin, who checked it, when, and where
              the corroboration sits in the source. It sounds painful, a few
              hours of work for a twelve-page research strategy, but it is the
              best defensive record you can build if a claim is ever
              challenged. The same discipline applies one step earlier, while
              you are still assembling sources. Our guide to{" "}
              <Int href="/blog/best-ai-tools-for-literature-review">
                AI tools for literature review
              </Int>{" "}
              covers which tools help with retrieval and which still need a
              human check before a citation goes anywhere near a draft.
            </p>

            <FieldNote title="Where this bites hardest" tone="warning">
              The failures that cost the most are not the ones a lookup
              catches. A citation that resolves but does not say what the
              sentence claims, or a stronger verb attached to pilot data, will
              pass an existence check and land on the investigators&apos;
              judgment if a reviewer or program officer ever asks.
            </FieldNote>

            {/* 03 */}
            <NumberedHeading id="privacy" num="03">
              Where privacy and confidentiality break down
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Data exits your custody the second it is entered into a system
              you do not manage. What happens to it then depends on the
              supplier&apos;s terms, which differ for each product and change
              over time, so blanket claims about &ldquo;AI companies&rdquo; are
              not useful. Two facts are better: language models can remember
              and regurgitate parts of their training set, and academics have
              shown the extraction of exact training examples from deployed
              models <Cite n={11} />. Whether a vendor trains on your prompts
              is a question your contract should answer. The underlying risk
              is not.
            </p>

            <p className={`${P} mt-4`}>
              Simply removing names is not sufficient to safeguard participant
              information. Re-identification studies have shown that people can
              be identified within supposedly anonymized data from just a
              handful of demographic variables <Cite n={12} />. Small sample
              sizes, uncommon disorders, exact dates, and specific locations
              are enough. The relevant frameworks are the Common Rule on human
              subjects research <Cite n={13} />, the HIPAA Privacy Rule where
              protected health information is involved <Cite n={14} />, and
              the protocols approved by your IRB together with the consent of
              the participants. Those consent forms almost certainly did not
              envision the data being shared with a third-party language
              model.
            </p>

            <p className={`${P} mt-4`}>
              Researchers typically ignore the categories that are not
              participant data at all. Obvious examples are unpublished
              preliminary data and manuscripts, where disclosure may
              jeopardize novelty and priority; data under a data use agreement
              that may not permit dissemination to third parties in any form;
              and a colleague&apos;s draft proposal sent to you for an
              internal mock review, which is not yours to upload. A helpful
              reflex to cultivate is to ask who else should approve this
              material before you start to type.
            </p>

            <div className="my-7">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <Image
                  src="/blogs/fig76.png"
                  alt="Default risk posture by data class and tool environment, shown as a grid mapping data sensitivity against tool types"
                  width={700}
                  height={622}
                  className="mx-auto h-auto w-full max-w-xl rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
                Figure 1. Default risk posture by data class and tool
                environment. This is a working default for planning, not a
                legal determination. Data use agreements, IRB approvals, and
                institutional policy take precedence over it.
              </p>
            </div>

            <p className={P}>
              You do not need to give up AI prompts altogether to reduce
              exposure. Two practical steps help. One, generalize your
              prompts. Instead of pasting the table with your results, describe
              the constraint as &ldquo;a cohort of several hundred adults with
              paired longitudinal biomarkers and high rates of attrition.&rdquo;
              Two, where the stakes are high, use a model hosted locally or
              contracted through your institution, but only after retention,
              training, location, and staff-access terms are settled with the
              vendor in writing. The prompt you type is your risk, and a vendor
              contract will not absorb it for you.
            </p>

            {/* 04 */}
            <NumberedHeading id="detection" num="04">
              AI detection is not a safety net
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Since NIH has stated that detection tools may be used{" "}
              <Cite n={5} />, some applicants assume that a clean detector
              score indicates compliance, while others fear that any AI
              involvement will register as a red flag. Neither notion is
              valid. Studies have documented that detectors can misidentify
              the writing of non-native English speakers as AI-generated{" "}
              <Cite n={15} />, which creates a real risk of false positives
              that would fall unevenly across the applicant pool. To my
              knowledge, NIH has not stated how detectors are applied or what
              threshold triggers action.
            </p>

            <p className={`${P} mt-4`}>
              Instead of obsessing over a detection score, it is far more
              prudent to keep a chain of evidence showing who authored what:
              timestamped first drafts by the researchers, version histories,
              logs of AI use, and a claims ledger. Should there ever be a
              query, the answer will sit in your own records and will not
              depend on any classifier&apos;s output.
            </p>

            {/* 05 */}
            <NumberedHeading id="checklist" num="05">
              The checklist
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Figure 2 shows the sequence. The tables that follow break each
              stage into specific checks and list the evidence that should be
              saved in the project file. Please tailor the wording to your
              institution&apos;s process for sponsored programs, as local
              requirements tend to be more stringent than those of the
              sponsor.
            </p>

            <div className="my-7">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <Image
                  src="/blogs/fig77.png"
                  alt="Compliance audit workflow diagram running from rule check through drafting checks to final archive"
                  width={560}
                  height={660}
                  className="mx-auto h-auto w-full max-w-md rounded-lg border border-slate-200 bg-white"
                />
              </div>
              <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
                Figure 2. Compliance audit workflow from rule check to
                archive. The two red branches are the points where proposals
                most often go wrong: a tool used for data it was never
                approved for, and claims submitted without an independent
                check.
              </p>
            </div>

            <SubHeading>Before drafting</SubHeading>
            <CheckTable rows={beforeDrafting} />

            <SubHeading>While drafting</SubHeading>
            <CheckTable rows={whileDrafting} />

            <SubHeading>Before submission</SubHeading>
            <CheckTable rows={beforeSubmission} />

            {/* 06 */}
            <NumberedHeading id="disclosure" num="06">
              Documenting and disclosing AI use
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              NSF suggests that proposers include a generative AI disclosure
              in the Project Description <Cite n={6} />. To my knowledge, NIH
              has no specific disclosure field in its current forms, so the
              originality standard <Cite n={5} /> applies instead. Do not
              assume that a disclosure can simply be placed in the
              Supplementary Documents section. Both sponsors limit what can go
              into those sections, and using any part of them for extra
              Project Description material may violate the formatting rules.
              If you are uncertain, consult your office of sponsored programs
              before submission. A short statement is usually enough. The
              detailed record stays in your own files.
            </p>

            <div className="my-6 overflow-hidden rounded-xl border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">
                  disclosure-statement-template.txt
                </p>
                <a
                  href={DISCLOSURE_HREF}
                  download="disclosure-statement-template.txt"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  <Download size={15} aria-hidden="true" />
                  Download
                </a>
              </div>
              <blockquote className="border-l-0 bg-slate-900 px-5 py-5 text-[14px] italic leading-relaxed text-slate-100">
                {DISCLOSURE_TEMPLATE}
              </blockquote>
            </div>

            <p className={P}>
              Write the statement only if every sentence in it is true for
              your project. Overstating how broadly you have reviewed
              something will serve you worse than staying silent. For the
              broader question of when AI assistance helps a research task and
              when it quietly undermines it, see our guide to{" "}
              <Int href="/blog/ai-in-scientific-research">
                AI in scientific research
              </Int>
              . If your next stop after the proposal is a manuscript built on
              the same literature, our piece on{" "}
              <Int href="/blog/ai-literature-review-q1-rejection">
                AI literature review and Q1 rejection
              </Int>{" "}
              covers how the same citation habits play out at the journal
              stage.
            </p>

            {/* 07 */}
            <NumberedHeading id="limits" num="07">
              What this checklist cannot do
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              This checklist cannot tell you how a specific program officer or
              study section will view your proposal, and it does not replace
              your institution&apos;s policy, which could well be more
              stringent than any sponsor&apos;s. Both the agency notices and
              executive-level AI policy have changed multiple times since
              2023, so make sure the version you are citing is the current
              one. Institutions looking for a governance framework around all
              of this tend to start from NIST&apos;s AI Risk Management
              Framework <Cite n={16} />, which is a risk framework rather than
              a grants compliance standard.
            </p>

            <p className={`${P} mt-4`}>
              The checklist also cannot fix a poor verification habit. Most of
              its points come down to two basics: one person actually reading
              the source behind a claim, and one person deciding what is
              allowed to leave the building. Tools will keep changing, but
              these habits will endure through the changes.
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
                Build the rest of your compliance workflow
              </p>
              <p className="mt-2 text-sm leading-[1.8] text-slate-700">
                This checklist is one piece of a larger process. Continue
                with the rest of the Knowledge Library for sponsor-specific
                guidance, AI tool reviews, and manuscript preparation.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog/nsf-nih-ai-research-proposal-compliance-guide-2027"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Read the NSF &amp; NIH compliance guide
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
                Entries marked &ldquo;No DOI assigned&rdquo; are regulations
                or agency notices, which are cited by identifier and URL.
                Confirm all links and DOIs at the source before citing.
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

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-900">
                  <Download size={18} aria-hidden="true" />
                </div>

                <p className="font-serif text-lg font-bold text-slate-950">
                  Disclosure statement template
                </p>

                <p className="mt-2 text-[13px] leading-[1.8] text-slate-600">
                  The wording used in this guide, ready to adapt and confirm
                  with your sponsored programs office.
                </p>

                <a
                  href={DISCLOSURE_HREF}
                  download="disclosure-statement-template.txt"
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
              <li><Link href={SLUG} className="transition hover:text-white">AI Hallucinations &amp; Data Privacy Checklist</Link></li>
              <li><Link href="/blog/nsf-nih-ai-research-proposal-compliance-guide-2027" className="transition hover:text-white">NSF &amp; NIH AI Compliance Guide</Link></li>
              <li><Link href="/blog/ai-literature-review-q1-rejection" className="transition hover:text-white">AI Literature Review &amp; Q1 Rejection</Link></li>
              <li><Link href="/blog/best-ai-tools-for-literature-review" className="transition hover:text-white">AI Tools for Literature Review</Link></li>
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