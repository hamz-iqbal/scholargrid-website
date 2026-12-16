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

const SLUG = "/blog/nsf-nih-ai-research-proposal-compliance-guide-2027";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const TITLE =
  "NSF & NIH Funding Guidelines 2027: How to Use AI in Research Proposals Without Violating Federal Rules";
const DESCRIPTION =
  "A compliance guide to AI in NSF and NIH proposals: NOT-OD-25-132, NSF disclosure and misconduct rules, data-protection limits, a verification protocol and ready-to-use disclosure templates.";

export const metadata: Metadata = {
  /* If your root layout already uses title.template "%s | ScholarGrid",
     keep this plain string; otherwise append " | ScholarGrid". */
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "NIH AI policy grant applications",
    "NOT-OD-25-132",
    "NSF PAPPG generative AI",
    "AI in grant proposals",
    "AI disclosure statement NSF",
    "NIH substantially developed by AI",
    "research proposal compliance checklist",
    "AI and research misconduct",
    "NIH peer review AI prohibition",
    "grant writing AI rules",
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
    q: "Does NIH ban the use of AI in grant applications?",
    a: "No. NIH did not prohibit AI assistance outright. NOT-OD-25-132 sets an originality standard: applications, or sections of applications, substantially developed by AI are not considered the original ideas of the applicant, and AI use detected after award can trigger enforcement and a research-misconduct referral. Use AI for limited support such as editing, not for originating your science.",
  },
  {
    q: "Does NSF require me to disclose AI use in my proposal?",
    a: "NSF’s December 2023 notice encourages proposers to disclose the extent and manner of generative AI use in the Project Description, but does not require it. Sponsor policy is changing, so check the PAPPG edition and solicitation in force on your due date for any dedicated disclosure field or required section.",
  },
  {
    q: "Can reviewers use AI tools on proposals they are assigned?",
    a: "No, not on the proposal content. NIH prohibits reviewers from using generative AI to analyze or formulate critiques and from uploading application content to such tools, and NSF prohibits reviewers from uploading proposal content to non-approved generative AI tools. Uploading someone else’s proposal to a public chatbot is a reportable confidentiality breach.",
  },
  {
    q: "Can I use ChatGPT to polish the language of my Specific Aims?",
    a: "Light language support on text you wrote yourself is the lowest-risk use, provided you accept or reject every change, no new claims are introduced and no confidential data are entered. The PI should write the hypothesis and aims first, record the date and version, and keep a log of the interaction.",
  },
  {
    q: "Where should an AI disclosure go in an NSF proposal?",
    a: "Do not assume a free-form AI appendix is allowed, because Supplementary Documents are tightly restricted. The safest option is a short sentence in the Project Description, counted against page limits. Keep the full disclosure and verification log in your institutional file, and use a dedicated field only if the current PAPPG or solicitation provides one.",
  },
  {
    q: "What can I safely paste into an AI tool?",
    a: "Published literature and public-domain text are the safest inputs. Treat any consumer chatbot as a public disclosure channel. Do not enter unpublished data, human-subjects data, controlled-access data, DUA-bound material or anyone else’s proposal. Where AI help is needed on sensitive material, prompt with abstracted descriptions and keep real numbers in the human-controlled document.",
  },
  {
    q: "How can I tell whether I have crossed the line?",
    a: "Use the working test: if you deleted the AI transcript, could the PI independently reconstruct and defend every hypothesis, aim and methodological choice from their own expertise? If not, the line has been crossed.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${PAGE_URL}#article`,
      headline:
        "NSF & NIH Funding Guidelines 2027: How to Use AI in Research Proposals Without Violating Federal Rules",
      description: DESCRIPTION,
      datePublished: "2026-12-02",
      dateModified: "2026-12-16",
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
          name: "NSF & NIH AI Guidelines 2027",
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
  { id: "introduction", title: "Scope and Verification Note" },
  { id: "summary", title: "1. Executive Summary" },
  { id: "risk-areas", title: "2. Critical Compliance Risks" },
  { id: "nsf", title: "3. NSF PAPPG: Safe AI Integration" },
  { id: "nih", title: "4. NIH Policy and Peer Review" },
  { id: "checklist", title: "5. Checklist and Disclosure Templates" },
  { id: "visuals", title: "6. Visual Guides" },
  { id: "references", title: "7. References and Official Guidelines" },
  { id: "closing", title: "Closing Principle" },
  { id: "faq", title: "FAQs" },
];

const related = [
  {
    href: "/blog/ai-literature-review-q1-rejection",
    title: "Beyond ChatGPT: AI Literature Reviews for Q1",
    text: "A five-step Human-in-the-Loop protocol for verified reviews.",
  },
  {
    href: "/blog/identify-a-real-research-gap",
    title: "How to Identify a Real Research Gap",
    text: "Build the defensible gap behind your Significance section.",
  },
  {
    href: "/blog/organize-research-papers-and-notes",
    title: "How to Organize Research Papers and Notes",
    text: "Keep the logs, ledgers and sources your audit trail needs.",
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

/** Confidence marker used in the original compliance guide */
function Tag({ kind }: { kind: "confirmed" | "verify" }) {
  const confirmed = kind === "confirmed";
  return (
    <span
      className={`ml-1 inline-block whitespace-nowrap rounded-full border px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide ${
        confirmed
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-amber-300 bg-amber-50 text-amber-900"
      }`}
    >
      {confirmed ? "Confirmed pattern" : "Verify"}
    </span>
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

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <CheckCircle2
        className="mt-1 h-[18px] w-[18px] shrink-0 text-blue-800"
        aria-hidden="true"
      />
      <span>{children}</span>
    </li>
  );
}

function CheckList({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mt-4 space-y-3 text-[15px] leading-[1.8] text-slate-700">
      {children}
    </ul>
  );
}

function Callout({
  title,
  tone = "info",
  children,
}: {
  title: string;
  tone?: "info" | "warn";
  children: React.ReactNode;
}) {
  const wrap =
    tone === "warn"
      ? "border-amber-200 bg-amber-50/70"
      : "border-blue-100 bg-blue-50/60";
  const heading = tone === "warn" ? "text-amber-950" : "text-blue-950";
  return (
    <div className={`my-6 rounded-lg border p-4 ${wrap}`}>
      <p className={`text-sm font-bold ${heading}`}>{title}</p>
      <div className="mt-1.5 text-sm leading-[1.8] text-slate-700">
        {children}
      </div>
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

function NumberedList({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="mt-5 space-y-2.5">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex gap-3 rounded-lg border border-slate-200 bg-white p-3.5"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-600"
          >
            {index + 1}
          </span>
          <span className="text-sm leading-[1.8] text-slate-700">{item}</span>
        </li>
      ))}
    </ol>
  );
}

/** Phase block with empty tick boxes, mirroring the audit checklist */
function ChecklistPhase({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <p className="font-serif text-base font-bold text-slate-950">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1 h-4 w-4 shrink-0 rounded border border-slate-400 bg-white"
            />
            <span className="text-sm leading-[1.8] text-slate-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TemplateBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200">
      <p className="border-b border-slate-200 bg-slate-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600">
        {label}
      </p>
      <pre className="overflow-x-auto whitespace-pre-wrap bg-slate-50 p-4 text-[13px] leading-relaxed text-slate-800">
        {text}
      </pre>
    </div>
  );
}

const P = "text-[15px] leading-[1.85] text-slate-700";

/* ------------------------------------------------------------------ */
/* Visual 1: compliance audit workflow (native, no image file)         */
/* ------------------------------------------------------------------ */

type FlowItem = {
  kind: "step" | "gate";
  text: string;
  stop?: string;
};

type FlowStage = {
  label: string;
  tone: string;
  badge: string;
  items: FlowItem[];
};

const flowStages: FlowStage[] = [
  {
    label: "Planning",
    tone: "border-slate-300 bg-slate-50",
    badge: "bg-slate-200 text-slate-800",
    items: [
      { kind: "step", text: "Identify the solicitation and the AI policy in force" },
      { kind: "step", text: "Classify data: public, restricted or controlled" },
      {
        kind: "gate",
        text: "Gate 1: Is the tool approved for this data class?",
        stop: "STOP: use an approved tool or abstract the prompt",
      },
    ],
  },
  {
    label: "Drafting",
    tone: "border-blue-200 bg-blue-50/60",
    badge: "bg-blue-200 text-blue-950",
    items: [
      { kind: "step", text: "Human-first drafting of aims and hypotheses" },
      { kind: "step", text: "Bounded AI use: edit, critique and code only" },
      { kind: "step", text: "Log every AI interaction" },
    ],
  },
  {
    label: "Verification",
    tone: "border-amber-200 bg-amber-50/70",
    badge: "bg-amber-200 text-amber-950",
    items: [
      { kind: "step", text: "Claim ledger and primary-source citation check" },
      {
        kind: "gate",
        text: "Gate 2: Are all claims verified by a second person?",
        stop: "REMEDIATE: fix or remove the claim, then return to the claim ledger",
      },
    ],
  },
  {
    label: "Institutional review",
    tone: "border-slate-300 bg-slate-50",
    badge: "bg-slate-200 text-slate-800",
    items: [
      { kind: "step", text: "Research office or compliance review" },
      {
        kind: "gate",
        text: "Gate 3: Is the disclosure placement allowed by the solicitation?",
        stop: "ADJUST: Project Description sentence or institutional file only, then return to review",
      },
    ],
  },
  {
    label: "Submission",
    tone: "border-emerald-200 bg-emerald-50/70",
    badge: "bg-emerald-200 text-emerald-950",
    items: [
      { kind: "step", text: "PI attestation and AOR certification" },
      { kind: "step", text: "Submit via Research.gov, Grants.gov or eRA Commons" },
      { kind: "step", text: "Archive the log, ledger and disclosure" },
    ],
  },
];

function ComplianceWorkflow() {
  return (
    <figure
      className="my-7 overflow-hidden rounded-xl border border-slate-200 bg-white"
      aria-label="Flowchart of the federal AI compliance audit from solicitation review through archival"
    >
      <div className="space-y-3 bg-slate-50 p-3 sm:p-5">
        {flowStages.map((stage, stageIndex) => (
          <div key={stage.label}>
            <div className={`rounded-lg border p-4 ${stage.tone}`}>
              <p
                className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${stage.badge}`}
              >
                {stageIndex + 1}. {stage.label}
              </p>
              <ol className="mt-3 space-y-2">
                {stage.items.map((item) => (
                  <li key={item.text}>
                    <div
                      className={`rounded-md border bg-white px-3 py-2.5 text-sm leading-relaxed ${
                        item.kind === "gate"
                          ? "border-slate-900 font-semibold text-slate-950"
                          : "border-slate-200 text-slate-700"
                      }`}
                    >
                      {item.kind === "gate" && (
                        <span className="mr-2 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                          Decision
                        </span>
                      )}
                      {item.text}
                    </div>
                    {item.stop && (
                      <p className="ml-4 mt-1.5 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs leading-relaxed text-rose-900">
                        <strong>If no:</strong> {item.stop}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
            {stageIndex < flowStages.length - 1 && (
              <div
                aria-hidden="true"
                className="flex justify-center py-1 text-slate-400"
              >
                <ChevronDown size={18} />
              </div>
            )}
          </div>
        ))}
      </div>
      <figcaption className="border-t border-slate-100 px-4 py-3 text-center text-xs leading-relaxed text-slate-500 sm:px-6 sm:text-sm">
        Figure 1. The federal AI compliance audit workflow, from prompt to
        submission. Each gate has a stop-or-remediate exit.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Visual 2: safe vs. unsafe AI data-flow matrix (native table)        */
/* ------------------------------------------------------------------ */

type Level = "green" | "amber" | "red";
type MatrixCell = { level: Level; text: string };

const matrixColumns = [
  "Public chatbot / public API",
  "Enterprise AI with zero-retention BAA",
  "Local / self-hosted LLM (air-gapped or VPC)",
];

const matrixRows: { data: string; cells: MatrixCell[] }[] = [
  {
    data: "Published literature, public-domain text",
    cells: [
      { level: "green", text: "OK" },
      { level: "green", text: "OK" },
      { level: "green", text: "OK" },
    ],
  },
  {
    data: "Your own non-confidential draft prose",
    cells: [
      { level: "amber", text: "Own risk; no novelty-sensitive text" },
      { level: "green", text: "OK" },
      { level: "green", text: "OK" },
    ],
  },
  {
    data: "Unpublished preliminary data and manuscripts",
    cells: [
      { level: "red", text: "STOP" },
      { level: "amber", text: "Contract plus PI and office approval" },
      { level: "amber", text: "Amber to green (access-controlled)" },
    ],
  },
  {
    data: "Human-subjects data (identifiable or re-identification risk)",
    cells: [
      { level: "red", text: "STOP" },
      { level: "amber", text: "IRB, privacy office and BAA" },
      { level: "amber", text: "IRB and privacy office approval" },
    ],
  },
  {
    data: "Controlled-access genomic or EHR data under a DUA",
    cells: [
      { level: "red", text: "STOP" },
      { level: "red", text: "Red unless the data owner authorizes" },
      { level: "amber", text: "Only if the DUA and NIH terms allow" },
    ],
  },
  {
    data: "Other people’s proposals and peer-review materials",
    cells: [
      { level: "red", text: "STOP" },
      { level: "red", text: "STOP" },
      { level: "red", text: "STOP" },
    ],
  },
  {
    data: "AI-generated code on research pipelines",
    cells: [
      { level: "amber", text: "License and security scan" },
      { level: "green", text: "With review" },
      { level: "green", text: "With review" },
    ],
  },
];

const levelStyle: Record<Level, { cell: string; label: string }> = {
  green: { cell: "bg-emerald-50 text-emerald-950", label: "Permitted" },
  amber: { cell: "bg-amber-50 text-amber-950", label: "Controls required" },
  red: { cell: "bg-rose-50 text-rose-950", label: "Prohibited" },
};

function DataFlowMatrix() {
  return (
    <div className="my-7">
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Safe versus unsafe AI data-flow matrix: data classes by
              deployment environment
            </caption>
            <thead>
              <tr className="bg-blue-950 text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Data class
                </th>
                {matrixColumns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3.5 font-semibold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrixRows.map((row) => (
                <tr key={row.data} className="border-b border-slate-100 align-top">
                  <th
                    scope="row"
                    className="bg-white px-4 py-3.5 text-left font-semibold text-slate-900"
                  >
                    {row.data}
                  </th>
                  {row.cells.map((cell, i) => (
                    <td
                      key={i}
                      className={`px-4 py-3.5 leading-relaxed ${levelStyle[cell.level].cell}`}
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-wide opacity-80">
                        {levelStyle[cell.level].label}
                      </span>
                      {cell.text}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
        Figure 2. Safe vs. unsafe AI data-flow matrix. Each cell is labelled
        in words as well as colour. This is a default risk posture, not a
        legal determination, so verify every cell against your DUAs and
        institutional policy.
      </p>
      <Callout title="Reading rules">
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            The most restrictive applicable rule always wins: DUA, IRB,
            institutional policy, sponsor notice.
          </li>
          <li>
            “Local” does not mean “compliant” without access control, logging
            and approval.
          </li>
          <li>Peer-review material is red everywhere.</li>
        </ol>
      </Callout>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Template text                                                       */
/* ------------------------------------------------------------------ */

const templateA = `AI Use Statement. Generative AI tools (<TOOL NAME, VERSION>, accessed <DATE RANGE>)
were used in preparing this proposal solely for <e.g., grammar and concision editing of
human-authored text / debugging of analysis code>. All hypotheses, aims, experimental
design, and scientific claims were originated by the investigators. No confidential,
human-subjects, or controlled-access data were entered into these tools. All citations
and factual claims were independently verified by the investigators against primary
sources. The investigators take full responsibility for the content of this proposal.`;

const templateB = `AI USAGE DISCLOSURE AND ATTESTATION

Proposal title: ______________________________
Sponsor / Program / Solicitation: _______________
PI: ______________  Institution: ______________
Prepared on: ____ / ____ / ______

1. TOOLS USED
Tool name / vendor / version: ____________________
Deployment: [ ] Institutional enterprise  [ ] Local/self-hosted  [ ] Public consumer
Data-handling terms reviewed (retention/training): [ ] Yes  [ ] No

2. PURPOSE AND EXTENT (check all that apply)
[ ] Grammar, spelling, concision of human-written text
[ ] Reference formatting
[ ] Literature discovery (all sources independently retrieved and read)
[ ] Brainstorming / adversarial critique (outputs filtered by investigators)
[ ] Code assistance (reviewed, tested, license-scanned)
[ ] Other: ______________________________________
Sections touched: ______________________________
Approximate proportion of text influenced by AI suggestions: ____ %

3. EXPLICIT EXCLUSIONS (investigator must confirm each)
[ ] AI did not generate hypotheses, specific aims, or the central research design.
[ ] AI did not generate or alter data, figures, or results.
[ ] No unpublished, confidential, DUA-bound, controlled-access, or human-subjects
    data were entered into any tool not approved for that data class.
[ ] No third-party proposal or confidential review was entered into any tool.

4. VERIFICATION
Claim ledger completed: [ ] Yes   Independent citation check by: ______________
Date completed: ____ / ____ / ______

5. ATTESTATION
I attest that the ideas in this proposal originate with the named investigators, that
I have verified its factual content, and that this disclosure is accurate.

PI signature: ____________________  Date: ______________
Research compliance officer: ____________  Date: ______________`;

/* ------------------------------------------------------------------ */
/* Article body                                                        */
/* ------------------------------------------------------------------ */

function ArticleBody() {
  const ideaVsFabrication = [
    ["Role of AI", "Brainstorming, critique, structure, clarity, code assistance", "Producing the scientific argument, aims, hypotheses or results narrative"],
    ["Intellectual origin", "Human PI; AI output is raw material filtered by expertise", "AI is the de facto author of the central ideas"],
    ["NIH NOT-OD-25-132 exposure", "Low if human-originated and verified", "High: “substantially developed by AI”"],
    ["NSF exposure", "Low; disclosure encouraged", "Moderate to high (misconduct and certification risk if unverified)"],
    ["Verification burden", "Standard", "Unmanageable in practice; errors propagate"],
    ["Defensible when audited?", "Yes, with documentation", "Rarely"],
  ];

  const nsfUseCases = [
    ["Grammar, concision and clarity edits to human-written text", "Acceptable", "Human accepts or rejects every change; no new claims introduced"],
    ["Reformatting references to style guidelines", "Acceptable", "Verify output against source records"],
    ["Literature discovery (finding papers to read)", "Acceptable", "Read the papers; verify every citation in a database"],
    ["Literature synthesis paragraphs", "Conditional", "Human rewrite from sources; verify every assertion"],
    ["Code optimization, debugging, unit tests for research software", "Acceptable", "Human review, license and security scan, reproducibility documentation"],
    ["Brainstorming alternative framings, anticipating reviewer objections", "Acceptable", "Ideas are filtered and owned by the PI"],
    ["Drafting Broader Impacts boilerplate", "Conditional", "Must reflect real, specific institutional plans; no invented partnerships"],
    ["Generating hypotheses or research questions", "Unacceptable as authored text", "Using AI as a sparring partner is defensible; accepting its hypothesis as yours is not"],
    ["Generating the Project Summary, Intellectual Merit statement or Approach wholesale", "Unacceptable", "Authorship and certification risk"],
    ["Creating or “completing” preliminary data, figures or results", "Prohibited", "Fabrication"],
    ["Inventing letters of collaboration, biosketch entries or facilities descriptions", "Prohibited", "Fabrication, certification violation"],
    ["Uploading others’ proposals or confidential reviews", "Prohibited", "Confidentiality breach"],
  ];

  const nihNotices = [
    ["NOT-OD-23-149", "No generative AI in analyzing or formulating peer review critiques; no uploading application content", "Reviewers, SROs, Council"],
    ["NOT-OD-25-132", "Applications substantially developed by AI are not considered original; AI detection may be used; post-award findings can trigger misconduct referral; six-application-per-PI annual cap", "Applicants and PIs"],
    ["NOT-OD-25-081 and related genomic-data notices", "Restrictions on controlled-access human genomic data in generative AI tools (verify current text)", "Approved users of controlled-access data"],
    ["Applicable NIH GPS chapters on integrity, rigor and certification", "Applicant certifies accuracy; false statements carry administrative, civil and criminal exposure", "AOR and institution"],
  ];

  const phases: { title: string; items: string[] }[] = [
    {
      title: "Phase A: Before drafting",
      items: [
        "Identify the solicitation, PAPPG edition, or NIH FOA/NOFO in force at the due date; read its AI-specific language.",
        "Confirm which AI tools your institution has approved and under what contract terms.",
        "Classify data: public, internal, restricted, controlled. Map each class to permitted tools (see Figure 2).",
        "Open an AI Use Log (tool, version, date, purpose, input class, output used).",
      ],
    },
    {
      title: "Phase B: During drafting",
      items: [
        "Human-first drafting of aims, hypotheses and approach.",
        "No confidential, DUA-bound or human-subjects data in unapproved tools.",
        "Log every AI interaction that influenced text or code.",
        "Retrieve every citation from a primary database, not from AI output.",
      ],
    },
    {
      title: "Phase C: Verification",
      items: [
        "Claim ledger completed for Aims, Summary/Overview and Significance.",
        "Independent second-person citation check complete.",
        "Figures, tables and preliminary data reconciled to source files.",
        "Plagiarism and similarity screening; check for verbatim reproduction of published text.",
        "Code produced with AI reviewed, tested and license-scanned.",
      ],
    },
    {
      title: "Phase D: Institutional review",
      items: [
        "Research office or compliance officer reviews the log and disclosure language.",
        "Disclosure placement confirmed against the current page limits and document rules (do not use Supplementary Documents unless the solicitation allows it).",
        "Biosketches, letters of collaboration and facilities text confirmed human-authored and accurate.",
      ],
    },
    {
      title: "Phase E: Certification and submission",
      items: [
        "PI attests to origination and verification.",
        "AOR certification reviewed (accuracy, compliance, misconduct representations).",
        "Validation errors resolved in the submission system; submitted package inspected as rendered.",
        "Log, ledger and disclosure archived per record-retention policy.",
      ],
    },
  ];

  const refGroups: { title: string; items: React.ReactNode[] }[] = [
    {
      title: "7.1 NSF",
      items: [
        <>
          National Science Foundation, <i>Proposal &amp; Award Policies &amp;
          Procedures Guide (PAPPG)</i>, edition in force at the proposal due
          date.{" "}
          <Ext href="https://www.nsf.gov/policies/pappg">nsf.gov/policies/pappg</Ext>{" "}
          <Tag kind="verify" />
        </>,
        <>
          National Science Foundation, “Notice to research community: Use of
          generative artificial intelligence technology in the NSF merit
          review process,” December 2023.{" "}
          <Ext href="https://www.nsf.gov/news/notice-to-the-research-community-on-ai">
            nsf.gov
          </Ext>
        </>,
        <>
          National Science Foundation, Research Misconduct, 45 C.F.R. Part 689.{" "}
          <Ext href="https://www.ecfr.gov/current/title-45/subtitle-B/chapter-VI/part-689">
            eCFR
          </Ext>
        </>,
      ],
    },
    {
      title: "7.2 NIH / HHS",
      items: [
        <>
          National Institutes of Health, NOT-OD-23-149, “The Use of Generative
          Artificial Intelligence Technologies is Prohibited for the NIH Peer
          Review Process,” June 2023.{" "}
          <Ext href="https://grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html">
            grants.nih.gov
          </Ext>
        </>,
        <>
          National Institutes of Health, NOT-OD-25-132, “Supporting Fairness
          and Originality in NIH Research Applications,” July 2025.{" "}
          <Ext href="https://www.grants.nih.gov/grants/guide/notice-files/NOT-OD-25-132.html">
            grants.nih.gov
          </Ext>
          ; also published in the{" "}
          <Ext href="https://www.govinfo.gov/content/pkg/FR-2025-08-05/html/2025-14744.htm">
            Federal Register
          </Ext>
          .
        </>,
        <>
          National Institutes of Health, NOT-OD-25-081 and related
          controlled-access genomic data notices. <Tag kind="verify" />
        </>,
        <>
          National Institutes of Health, <i>NIH Grants Policy Statement</i>,
          current edition. <Tag kind="verify" />
        </>,
        <>
          Public Health Service Policies on Research Misconduct, 42 C.F.R.
          Part 93.{" "}
          <Ext href="https://www.ecfr.gov/current/title-42/chapter-I/subchapter-H/part-93">
            eCFR
          </Ext>
        </>,
        <>
          Protection of Human Subjects (Common Rule), 45 C.F.R. Part 46{" "}
          (<Ext href="https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-46">
            eCFR
          </Ext>
          ); HIPAA Privacy Rule, 45 C.F.R. Parts 160 and 164.
        </>,
      ],
    },
    {
      title: "7.3 Executive branch and standards",
      items: [
        <>
          National Institute of Standards and Technology, <i>Artificial
          Intelligence Risk Management Framework (AI RMF 1.0)</i>, NIST AI
          100-1, 2023.{" "}
          <Ext href="https://doi.org/10.6028/NIST.AI.100-1">
            doi:10.6028/NIST.AI.100-1
          </Ext>
        </>,
        <>
          National Institute of Standards and Technology, <i>Artificial
          Intelligence Risk Management Framework: Generative Artificial
          Intelligence Profile</i>, NIST AI 600-1, 2024.{" "}
          <Ext href="https://doi.org/10.6028/NIST.AI.600-1">
            doi:10.6028/NIST.AI.600-1
          </Ext>
        </>,
        <>
          White House Office of Science and Technology Policy, <i>Blueprint
          for an AI Bill of Rights</i>, 2022, and subsequent OSTP/OMB federal
          AI memoranda. <Tag kind="verify" />
        </>,
        <>Federal Policy on Research Misconduct, OSTP, 2000.</>,
      ],
    },
    {
      title: "7.4 Intellectual property",
      items: [
        <>
          <i>Thaler v. Vidal</i>, 43 F.4th 1207 (Fed. Cir. 2022) (inventors
          must be natural persons).
        </>,
        <>
          U.S. Copyright Office, <i>Copyright and Artificial Intelligence</i>,
          Part 2: Copyrightability, January 2025 (
          <Ext href="https://www.copyright.gov/ai/">copyright.gov/ai</Ext>);
          and <i>Thaler v. Perlmutter</i> (D.C. Cir. 2025) on human
          authorship.
        </>,
        <>
          U.S. Patent and Trademark Office, inventorship guidance for
          AI-assisted inventions (2024, since revised).{" "}
          <Ext href="https://www.uspto.gov/initiatives/artificial-intelligence">
            uspto.gov
          </Ext>{" "}
          <Tag kind="verify" />
        </>,
        <>
          Bayh-Dole Act, 35 U.S.C. §§ 200–212.{" "}
          <Ext href="https://www.law.cornell.edu/uscode/text/35/part-II/chapter-18">
            Cornell LII
          </Ext>
        </>,
      ],
    },
    {
      title: "7.5 Scholarly literature on AI and scientific integrity",
      items: [
        <>
          Z. Ji et al., “Survey of hallucination in natural language
          generation,” <i>ACM Computing Surveys</i>, vol. 55, no. 12, 2023.{" "}
          <Ext href="https://doi.org/10.1145/3571730">doi:10.1145/3571730</Ext>
        </>,
        <>
          H. Alkaissi and S. I. McFarlane, “Artificial hallucinations in
          ChatGPT: Implications in scientific writing,” <i>Cureus</i>, vol.
          15, no. 2, p. e35179, 2023.{" "}
          <Ext href="https://doi.org/10.7759/cureus.35179">
            doi:10.7759/cureus.35179
          </Ext>
        </>,
        <>
          H. H. Thorp, “ChatGPT is fun, but not an author,” <i>Science</i>,
          vol. 379, no. 6630, p. 313, 2023.{" "}
          <Ext href="https://doi.org/10.1126/science.adg7879">
            doi:10.1126/science.adg7879
          </Ext>
        </>,
        <>
          Nature editorial, “Tools such as ChatGPT threaten transparent
          science; here are our ground rules for their use,” <i>Nature</i>,
          vol. 613, p. 612, 2023.{" "}
          <Ext href="https://doi.org/10.1038/d41586-023-00191-1">
            doi:10.1038/d41586-023-00191-1
          </Ext>
        </>,
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased selection:bg-blue-100">
      {/* Announcement bar */}
      <div className="bg-blue-950 px-4 py-2 text-center text-xs leading-relaxed text-blue-100 sm:text-sm">
        Academic Research Resources, Research Funding and Compliance Insights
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
                Funding and Compliance
              </span>
            </nav>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-900">
                Funding and Compliance
              </span>

              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-02">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <Clock size={14} aria-hidden="true" />
                22 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight text-slate-950 sm:text-4xl lg:text-[44px]">
              NSF &amp; NIH Funding Guidelines 2027: How to Use AI in Research
              Proposals Without Violating Federal Rules
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              A compliance and editorial guide for postdocs, PIs, research
              administrators and grant writers: what NSF and NIH actually
              regulate, where AI use creates exposure, and a practical
              verification workflow with disclosure templates.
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
                    Research Funding and Compliance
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
            {/* Scope and verification */}
            <section
              id="introduction"
              aria-labelledby="introduction-heading"
              className="mb-7 scroll-mt-28"
            >
              <h2 id="introduction-heading" className="sr-only">
                Scope and verification note
              </h2>
              <div className="rounded-r-lg border-l-[3px] border-blue-800 bg-slate-50 px-5 py-5 sm:px-6">
                <p className="text-[15px] leading-[1.85] text-slate-700 sm:text-base">
                  This guide is written from a research-compliance
                  perspective. It is <strong>not legal advice</strong>, and
                  every citation should be verified against the current
                  sponsor text before you rely on it. Sponsors are not
                  regulating a technology. They are regulating authorship,
                  originality and accountability, and the practical question
                  for every proposal is who originated the ideas, who
                  verified the claims and what information left your
                  institution’s control.
                </p>
              </div>
            </section>

            <Callout title="Scope and verification note" tone="warn">
              <p>
                Statements below are marked <Tag kind="confirmed" /> for
                stable policy we are confident of, or <Tag kind="verify" />{" "}
                where you must check the current edition before acting. Pull
                the PAPPG edition in effect for your solicitation’s due date
                and the current NIH Grants Policy Statement before finalizing
                a submission.
              </p>
              <p className="mt-2">
                <strong>Status check, December 2026.</strong> The NIH
                notice NOT-OD-25-132 (released 17 July 2025, effective for
                the 25 September 2025 receipt date) and its six-applications
                per PI per year limit are confirmed in the NIH notice and the
                Federal Register. For NSF, university compliance pages report
                that PAPPG 24-1 Supplement 1 (effective 8 December 2025)
                added AI-based tools to the research-misconduct definition,
                while disclosure of AI use in the Project Description is still
                described as encouraged rather than required. We could not
                confirm the text of any 2026–2027 PAPPG edition, so check
                nsf.gov for what governs your due date.
              </p>
            </Callout>

            {/* 1. Executive summary */}
            <SectionHeading id="summary" number="Section 1">
              Executive Summary and the Epistemological Shift
            </SectionHeading>

            <SubHeading>1.1 The policy landscape</SubHeading>
            <p className={`${P} mt-3`}>
              Federal sponsors have moved from permissive silence
              (2022–2023) to a layered regime:{" "}
              <strong>
                hard prohibitions in peer review, originality and integrity
                standards for applicants, and data-protection rules that
                constrain what may be typed into any AI tool.
              </strong>{" "}
              The operative documents are:
            </p>

            <CheckList>
              <Check>
                <strong>NIH (peer review):</strong>{" "}
                <Ext href="https://grants.nih.gov/grants/guide/notice-files/NOT-OD-23-149.html">
                  NOT-OD-23-149
                </Ext>{" "}
                prohibits reviewers from using generative AI in analyzing or
                formulating critiques of applications, and from uploading
                application content to such tools.
              </Check>
              <Check>
                <strong>NIH (applicants):</strong>{" "}
                <Ext href="https://www.grants.nih.gov/grants/guide/notice-files/NOT-OD-25-132.html">
                  NOT-OD-25-132
                </Ext>{" "}
                (<em>Supporting Fairness and Originality in NIH Research
                Applications</em>) states that applications{" "}
                <em>substantially developed by AI</em> are not considered
                the original ideas of the applicant, and that NIH may take
                action, including referral for research-misconduct review,
                if AI use is detected after award. It also caps submissions
                at six per PI per calendar year. It applies to applications
                received on or after September 25, 2025, and to all activity
                codes except T activity codes and R13 conference grants.
              </Check>
              <Check>
                <strong>NIH (data):</strong> NOT-OD-25-081 and related
                controlled-access-data security notices restrict putting
                controlled-access human genomic data into generative AI
                tools. <Tag kind="verify" />
              </Check>
              <Check>
                <strong>NSF (peer review):</strong> the{" "}
                <Ext href="https://www.nsf.gov/news/notice-to-the-research-community-on-ai">
                  December 2023 NSF notice
                </Ext>{" "}
                on generative AI in merit review prohibits reviewers from
                uploading proposal content to non-approved generative AI
                tools, and <em>encourages</em> proposers to disclose the
                extent and manner of AI use in the Project Description.
              </Check>
              <Check>
                <strong>NSF (applicants):</strong> the PAPPG’s existing
                rules on plagiarism, fabrication, falsification and
                certification (the AOR certifies accuracy and compliance on
                submission) apply to AI-assisted text without modification.
                NSF’s misconduct regulation is 45 CFR Part 689.
              </Check>
              <Check>
                <strong>Cross-government:</strong> OMB’s federal AI use
                memoranda, the NIST AI Risk Management Framework (AI RMF
                1.0) and its Generative AI Profile (NIST AI 600-1), and
                OSTP-era frameworks shape agency posture. Executive-level AI
                policy has changed materially since 2023; treat any cited
                executive order as potentially superseded.
              </Check>
            </CheckList>

            <SubHeading>1.2 The epistemological shift</SubHeading>
            <p className={`${P} mt-3`}>
              Sponsors are not regulating a <em>technology</em>; they are
              regulating <strong>authorship, originality and accountability.</strong>{" "}
              A proposal is a certified scientific representation by named
              investigators. The compliance question is never “was AI used?”
              but “<strong>who originated the ideas, who verified the claims,
              and what information left the institution’s control?</strong>”
            </p>

            <SubHeading>1.3 Idea generation vs. textual fabrication</SubHeading>
            <DataTable
              caption="Comparison of AI for idea generation and support versus AI for textual fabrication"
              headers={[
                "Dimension",
                "AI for idea generation / support",
                "AI for textual fabrication",
              ]}
              rows={ideaVsFabrication}
              minWidthClass="min-w-[760px]"
              note="Table 1. Idea generation and support versus textual fabrication."
            />

            <Callout title="Working test">
              If you deleted the AI transcript, could the PI independently
              reconstruct and defend every hypothesis, aim and methodological
              choice from their own expertise? If not, the line has been
              crossed.
            </Callout>

            {/* 2. Risk areas */}
            <SectionHeading id="risk-areas" number="Section 2">
              Critical Compliance Risk Areas
            </SectionHeading>

            <SubHeading>2.1 Peer review integrity and confidentiality</SubHeading>
            <p className={`${P} mt-3`}>
              <strong>Who is bound.</strong> The strictest confidentiality
              duties fall on <em>reviewers</em> (NIH study section members;
              NSF panelists and ad hoc reviewers). Applicants face a
              different, still serious exposure. When prompting a public LLM,
              applicants must still protect:
            </p>

            <CheckList>
              <Check>
                Unpublished preliminary data and unpublished manuscripts,
                which risk loss of novelty, prior-art complications and
                breach of co-author or collaborator expectations.
              </Check>
              <Check>
                Data governed by <strong>data use agreements (DUAs)</strong>,
                material transfer agreements or industry sponsor contracts
                that prohibit third-party disclosure.
              </Check>
              <Check>
                Human-subjects data, identifiable or potentially
                re-identifiable (HIPAA, 45 CFR Part 46, IRB protocols,
                informed-consent language).
              </Check>
              <Check>
                Controlled-access datasets (dbGaP, All of Us, UK
                Biobank-style repositories) whose terms increasingly
                prohibit generative AI ingestion.
              </Check>
              <Check>
                <strong>Other people’s confidential material</strong>: a
                colleague’s draft proposal for internal review, or a
                proposal you are reviewing. Uploading the latter to a public
                LLM is a reportable confidentiality breach.
              </Check>
            </CheckList>

            <p className={`${P} mt-5`}>
              <strong>Operational rules:</strong>
            </p>
            <NumberedList
              items={[
                <>
                  <strong className="text-slate-900">Reviewers:</strong> no
                  AI tool use on assigned proposals. No exceptions short of
                  explicit written sponsor authorization.
                </>,
                <>
                  <strong className="text-slate-900">Applicants:</strong>{" "}
                  treat any consumer chatbot as a{" "}
                  <em>public disclosure channel</em> unless your institution
                  has an executed enterprise agreement with no-training,
                  no-retention and data-residency terms.
                </>,
                <>
                  <strong className="text-slate-900">Internal mock-review pools:</strong>{" "}
                  apply the same restrictions; the colleague’s draft is not
                  yours to upload.
                </>,
              ]}
            />

            <SubHeading>2.2 Hallucinated citations and data fabrication</SubHeading>
            <p className={`${P} mt-3`}>
              Large language models produce plausible but nonexistent
              references, misattributed findings and invented effect sizes.
              In federal proposals this is not a stylistic flaw; it can be
              framed as <strong>fabrication</strong> under 42 CFR Part 93
              (PHS) or 45 CFR Part 689 (NSF) when reckless or knowing. Ji et
              al. (2023) describe the underlying mechanism in their survey of
              hallucination in language generation, and our guide to{" "}
              <Int href="/blog/ai-literature-review-q1-rejection">
                AI-assisted literature reviews
              </Int>{" "}
              summarises the empirical evidence on fabricated citations.
            </p>

            <p className={`${P} mt-3`}>
              <strong>Highest-risk locations:</strong>
            </p>
            <CheckList>
              <Check>
                <strong>Specific Aims (NIH) and Project Summary/Overview
                (NSF):</strong> the most-read page; a single false premise
                discredits the whole application.
              </Check>
              <Check>
                <strong>Significance/Background:</strong> statistics on
                disease burden, prevalence and market size. Our guide to{" "}
                <Int href="/blog/identify-a-real-research-gap">
                  identifying a real research gap
                </Int>{" "}
                shows how to ground this section in verified evidence.
              </Check>
              <Check>
                <strong>Rigor and Reproducibility / Data Management Plans:</strong>{" "}
                invented standards, repositories or compliance claims.
              </Check>
              <Check>
                <strong>Preliminary data narrative:</strong> AI “smoothing”
                that overstates what figures show.
              </Check>
            </CheckList>

            <p className={`${P} mt-4`}>
              <strong>Mitigation standard:</strong> every citation retrieved
              from a verified database (
              <Ext href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</Ext>, a
              DOI resolver such as <Ext href="https://doi.org/">doi.org</Ext>,
              or the publisher site), not from model memory; every
              quantitative claim traced to a primary source by a named human;
              and a signed verification log (see Section 5). A reference
              manager and an organised notes system make this far easier; see{" "}
              <Int href="/blog/organize-research-papers-and-notes">
                how to organize research papers and notes
              </Int>
              .
            </p>

            <SubHeading>
              2.3 Intellectual property and ownership of AI-assisted methods
            </SubHeading>
            <CheckList>
              <Check>
                <strong>Copyright.</strong> The U.S. Copyright Office has
                maintained that works require human authorship; purely
                AI-generated material is not protectable, and AI-assisted
                works are protected only for human-authored contributions.
                Proposal text is rarely commercialized, but protocol text,
                software and training materials produced under an award may
                be.
              </Check>
              <Check>
                <strong>Patent inventorship.</strong> Only natural persons
                may be inventors (<em>Thaler v. Vidal</em>, Fed. Cir. 2022).
                USPTO guidance on AI-assisted inventions has been revised
                since 2024 <Tag kind="verify" />; the practical rule is that
                a human must make a significant contribution to conception.
              </Check>
              <Check>
                <strong>Bayh-Dole (35 U.S.C. §§ 200–212).</strong> Invention
                disclosure to the institution is required for subject
                inventions. If an AI tool materially shaped an invention,
                document the human conception trail <em>contemporaneously</em>.
              </Check>
              <Check>
                <strong>Vendor terms.</strong> Consumer AI terms may grant the
                provider licenses to inputs or limit your use of outputs.
                Review before inputting anything with commercial potential.
              </Check>
              <Check>
                <strong>Training-data contamination.</strong> AI-generated
                code or methods may reproduce licensed or copyrighted
                material; scan and attribute.
              </Check>
            </CheckList>

            {/* 3. NSF */}
            <SectionHeading id="nsf" number="Section 3">
              NSF PAPPG: Safe AI Integration
            </SectionHeading>

            <SubHeading>3.1 Official stance</SubHeading>
            <p className={`${P} mt-3`}>
              <Tag kind="confirmed" /> <Tag kind="verify" />{" "}
              <span className="text-sm text-slate-500">
                (verify the 2026–2027 edition)
              </span>
            </p>
            <CheckList>
              <Check>NSF does not ban AI use in proposal preparation.</Check>
              <Check>
                NSF <em>encourages</em> proposers to indicate the extent and
                manner of AI use in the <strong>Project Description</strong>.
              </Check>
              <Check>
                The proposal remains the responsibility of the PI and Senior
                Personnel; the Authorized Organizational Representative
                certifies compliance at submission.
              </Check>
              <Check>
                Reviewers may not upload proposal content to non-approved
                generative AI tools, which also means{" "}
                <strong>
                  anything you put in a proposal can be assumed to be
                  reviewed by humans only
                </strong>
                ; do not embed hidden prompts or manipulative text intended
                to influence automated review.
              </Check>
            </CheckList>

            <SubHeading>3.2 Where and how to disclose</SubHeading>
            <Callout title="Critical caution" tone="warn">
              The PAPPG sharply limits <strong>Supplementary Documents</strong>:
              they may not be used to circumvent page limits or carry
              additional narrative, and only listed document types are
              allowed. Do <strong>not</strong> assume a free-form “AI
              disclosure appendix” is permitted.
            </Callout>
            <p className={P}>Safe options, in order of preference:</p>
            <NumberedList
              items={[
                <>
                  <strong className="text-slate-900">
                    A short sentence in the Project Description
                  </strong>{" "}
                  (for example, in the methods or an “Approach and Rigor”
                  subsection) stating the extent and manner of AI use,
                  consistent with NSF’s encouragement. Count it against page
                  limits.
                </>,
                <>
                  <strong className="text-slate-900">
                    Data Management and Sharing Plan or Software Management
                    language
                  </strong>{" "}
                  where AI tools are actually part of the research workflow,
                  not proposal drafting.
                </>,
                <>
                  <strong className="text-slate-900">Institutional file</strong>{" "}
                  (not submitted): retain the full disclosure and
                  verification log under your research-integrity office’s
                  records policy.
                </>,
                <>
                  If the current PAPPG or solicitation adds a{" "}
                  <strong className="text-slate-900">
                    dedicated disclosure field or required section
                  </strong>{" "}
                  <Tag kind="verify" />, use that exactly and nowhere else.
                </>,
              ]}
            />
            <p className={`${P} mt-4`}>
              The long-form template in Section 5.2 is designed for the
              institutional file and for adaptation into a one- to
              three-sentence Project Description statement.
            </p>

            <SubHeading>3.3 Acceptable vs. unacceptable use cases</SubHeading>
            <DataTable
              caption="NSF proposal preparation: acceptable, conditional, unacceptable and prohibited AI use cases"
              headers={["Activity", "Status", "Conditions"]}
              rows={nsfUseCases}
              minWidthClass="min-w-[760px]"
              note="Table 2. Acceptable versus unacceptable AI use cases in NSF proposal preparation."
            />

            {/* 4. NIH */}
            <SectionHeading id="nih" number="Section 4">
              NIH Grants Policy and Peer Review Confidentiality
            </SectionHeading>

            <SubHeading>4.1 NOT-OD compliance map</SubHeading>
            <DataTable
              caption="NIH notices on AI, their core requirements and who they bind"
              headers={["Notice", "Core requirement", "Who it binds"]}
              rows={nihNotices}
              minWidthClass="min-w-[760px]"
              note="Table 3. NIH compliance map."
            />

            <p className={P}>
              <strong>Practical reading of NOT-OD-25-132.</strong> NIH did
              not prohibit AI assistance outright. It set an{" "}
              <strong>originality standard</strong> and a{" "}
              <strong>post-hoc enforcement hook.</strong> The risk is
              asymmetric: AI-heavy text may be flagged during review or
              revisited after award, with the institution bearing
              cost-disallowance and reputational exposure.
            </p>

            <SubHeading>
              4.2 Protecting human-subjects data and preliminary results
            </SubHeading>
            <p className={`${P} mt-3`}>
              <strong>
                Never enter into a public or non-contracted AI tool:
              </strong>
            </p>
            <CheckList>
              <Check>
                Identifiable participant data, even “anonymized” free text
                that could be re-identified through rare conditions, small
                geographic units or dates.
              </Check>
              <Check>
                Genomic, imaging or EHR-derived data under DUAs or controlled
                access.
              </Check>
              <Check>Unpublished preliminary results and raw datasets.</Check>
              <Check>
                IRB-protected protocol details and consent documents under
                active review.
              </Check>
            </CheckList>

            <p className={`${P} mt-4`}>
              <strong>Safe pattern:</strong> prompt with{" "}
              <em>abstracted descriptions</em> (“a cohort of roughly 400
              adults with Stage III disease and paired longitudinal
              biomarkers”) rather than data, and keep real numbers in the
              human-controlled document.
            </p>
            <p className={`${P} mt-3`}>
              <strong>Institutional controls to demand:</strong> enterprise
              AI agreements with zero-retention and no-training clauses;
              approved local or VPC-hosted models for sensitive work; and IRB
              and privacy-office review for any AI workflow touching
              participant data. Figure 2 in Section 6 maps each data class to
              the environments where it can be used.
            </p>

            <SubHeading>
              4.3 The Human-in-the-Loop Verification Protocol for Specific
              Aims
            </SubHeading>
            <p className={`${P} mt-3`}>
              The Specific Aims page is the highest-leverage and
              highest-risk page. Apply this protocol:
            </p>
            <NumberedList
              items={[
                <>
                  <strong className="text-slate-900">Origination gate.</strong>{" "}
                  The PI writes the central hypothesis, aims and expected
                  outcomes in their own words <em>first</em>. Record the date
                  and file version.
                </>,
                <>
                  <strong className="text-slate-900">Bounded AI use.</strong>{" "}
                  If AI is used, restrict it to clarity, concision and
                  adversarial critique of the human draft. Prohibit
                  generation of new aims or claims.
                </>,
                <>
                  <strong className="text-slate-900">Claim ledger.</strong>{" "}
                  Extract every factual assertion and citation into a table:
                  claim, source, verifier initials, date, status.
                </>,
                <>
                  <strong className="text-slate-900">Independent verification.</strong>{" "}
                  A person other than the drafter confirms each citation
                  resolves to a real paper that supports the claim as stated.
                </>,
                <>
                  <strong className="text-slate-900">Numbers audit.</strong>{" "}
                  Every statistic is traced to a primary source or to the
                  study team’s own data.
                </>,
                <>
                  <strong className="text-slate-900">Coherence review.</strong>{" "}
                  Co-investigators confirm the aims match the Approach, the
                  budget and the preliminary data.
                </>,
                <>
                  <strong className="text-slate-900">Attestation.</strong>{" "}
                  The PI signs the verification log; the research office
                  files it.
                </>,
              ]}
            />

            {/* 5. Checklist */}
            <SectionHeading id="checklist" number="Section 5">
              Step-by-Step Compliance Checklist and Disclosure Templates
            </SectionHeading>

            <SubHeading>
              5.1 Pre-submission audit workflow (Research.gov, Grants.gov,
              eRA Commons)
            </SubHeading>
            <p className={`${P} mt-3`}>
              Work through the five phases below in order. Figure 1 in
              Section 6 shows the same workflow as a flowchart with its stop
              gates.
            </p>

            {phases.map((phase) => (
              <ChecklistPhase
                key={phase.title}
                title={phase.title}
                items={phase.items}
              />
            ))}

            <SubHeading>5.2 AI usage disclosure statement templates</SubHeading>
            <p className={`${P} mt-3`}>
              <strong>Template A: short statement.</strong> Adaptable for an
              NSF Project Description sentence, or for institutional use.
              Replace the bracketed text with your own details, and only keep
              statements that are true for your proposal.
            </p>
            <TemplateBlock label="Template A: short statement" text={templateA} />

            <p className={`${P} mt-3`}>
              <strong>Template B: full institutional disclosure and
              attestation.</strong> Retain this in the compliance file.
            </p>
            <TemplateBlock
              label="Template B: full institutional disclosure and attestation"
              text={templateB}
            />

            <Callout title="Placement note" tone="warn">
              Template B stays in the institutional file. Do not attach it to
              a federal submission unless the solicitation expressly provides
              a place for it.
            </Callout>

            {/* 6. Visuals */}
            <SectionHeading id="visuals" number="Section 6">
              Visual Guides
            </SectionHeading>

            <SubHeading>
              Figure 1: The federal AI compliance audit workflow (prompt to
              submission)
            </SubHeading>
            <p className={`${P} mt-3`}>
              Three decision gates (data classification, verification and
              institutional review) each route a failed check to a stop or
              remediation step before the proposal can move on.
            </p>
            <ComplianceWorkflow />

            <SubHeading>Figure 2: Safe vs. unsafe AI data-flow matrix</SubHeading>
            <p className={`${P} mt-3`}>
              Data classes run down the rows and deployment environments
              across the columns. Verify each cell against your DUAs and
              institutional policy.
            </p>
            <DataFlowMatrix />

            {/* 7. References */}
            <SectionHeading id="references" number="Section 7">
              References and Official Guidelines
            </SectionHeading>

            <p className={`${P} mt-4`}>
              Re-check every entry against the sponsor’s current publication,
              because numbering and edition dates change. Entries marked{" "}
              <Tag kind="verify" /> could not be confirmed for the 2026–2027
              cycle.
            </p>

            <Callout title="A note on DOIs">
              Statutes, regulations, NSF and NIH notices, court opinions and
              agency guides are not assigned DOIs, so they are cited by
              identifier and official URL. DOIs appear where one exists (NIST
              publications and journal articles). Resolve each at{" "}
              <Ext href="https://doi.org/">doi.org</Ext> and confirm the
              title and authors match before citing.
            </Callout>

            {refGroups.map((group) => (
              <div key={group.title}>
                <SubHeading>{group.title}</SubHeading>
                <ul className="mt-3 space-y-3 text-[13px] leading-[1.8] text-slate-600 sm:text-sm">
                  {group.items.map((reference, index) => (
                    <li
                      key={index}
                      className="rounded-lg border border-slate-200 bg-white px-4 py-3"
                    >
                      {reference}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <p className={`${P} mt-5`}>
              The four journal and editorial sources above are a starting set
              on hallucination and authorship, not a complete literature
              review. For more, search{" "}
              <Ext href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</Ext>,{" "}
              <Ext href="https://scholar.google.com/">Google Scholar</Ext> and
              your library discovery system for <em>generative AI and
              research integrity</em> and <em>AI in grant peer review</em>.
              The{" "}
              <Ext href="https://www.icmje.org/recommendations/">ICMJE</Ext>{" "}
              and{" "}
              <Ext href="https://publicationethics.org/">COPE</Ext> position
              statements on AI tools are authoritative but carry no DOIs, so
              cite them by URL and access date.
            </p>

            {/* Closing principle */}
            <section
              id="closing"
              aria-labelledby="closing-heading"
              className="mt-10 scroll-mt-28 border-t border-slate-200 pt-7"
            >
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-800">
                ScholarGrid Research Library
              </p>
              <h2
                id="closing-heading"
                className="mt-2 font-serif text-2xl font-bold text-slate-950 sm:text-[28px]"
              >
                Closing Principle
              </h2>
              <p className={`${P} mt-3`}>
                Use AI to <strong>sharpen</strong> what you already know and
                have verified. Do not use it to <strong>originate</strong>{" "}
                what you will certify. If a sponsor audit, a co-investigator
                or a reviewer asked you tomorrow to walk through the origin of
                every claim in your proposal, you should be able to do so
                with a log in hand and nothing to reconstruct.
              </p>
              <p className={`${P} mt-3`}>
                For the manuscripts that follow funded work, see our guides
                to the{" "}
                <Int href="/blog/q1-research-paper-structure">
                  structure of a Q1 research paper
                </Int>
                ,{" "}
                <Int href="/blog/formatting-guide">manuscript formatting</Int>{" "}
                and{" "}
                <Int href="/blog/paper-rejection-reasons">
                  why journals reject papers
                </Int>
                , or the{" "}
                <Int href="/blog/systematic-literature-review-guide">
                  systematic literature review guide
                </Int>{" "}
                for the evidence base behind your Significance section.
              </p>

              <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/60 p-6">
                <p className="font-serif text-lg font-bold text-blue-950">
                  Need help preparing a compliant, verified proposal?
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

            {/* FAQ */}
            <SectionHeading id="faq">
              Frequently Asked Questions About AI in NSF and NIH Proposals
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

            <p className="mt-5 text-xs italic leading-relaxed text-slate-500">
              This article is an editorial and compliance guide, not legal
              advice. Sponsor policies change; confirm the current text of
              every notice, the PAPPG edition and the NIH Grants Policy
              Statement before you submit.
            </p>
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
              <li><Link href="/blog/nsf-nih-ai-research-proposal-compliance-guide-2027" className="transition hover:text-white">NSF and NIH AI Guidelines</Link></li>
              <li><Link href="/blog/ai-literature-review-q1-rejection" className="transition hover:text-white">AI Literature Reviews for Q1</Link></li>
              <li><Link href="/blog/identify-a-real-research-gap" className="transition hover:text-white">Identify a Research Gap</Link></li>
              <li><Link href="/blog/organize-research-papers-and-notes" className="transition hover:text-white">Organize Papers and Notes</Link></li>
              <li><Link href="/blog/systematic-literature-review-guide" className="transition hover:text-white">Literature Review Guide</Link></li>
              <li><Link href="/blog/q1-research-paper-structure" className="transition hover:text-white">Q1 Research Paper Structure</Link></li>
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