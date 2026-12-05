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

const SLUG =
  "/blog/publishing-us-q1-journals-reviewer-expectations-reproducibility-ai-disclosure";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const TITLE =
  "Publishing in US-Based Q1 Journals: Navigating Reviewer Expectations, Reproducibility, and AI Disclosure";
const DESCRIPTION =
  "What editors and reviewers of US-based Q1 journals expect: reporting guidelines, a reproducibility package, AI disclosure wording, and a pre-submission audit to run before you submit.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "publishing in US Q1 journals",
    "reviewer expectations top journals",
    "reproducibility package journal submission",
    "AI disclosure journal manuscript",
    "reporting guidelines CONSORT PRISMA STROBE",
    "data availability statement",
    "pre-submission checklist manuscript",
    "ICMJE AI policy",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "ScholarGrid",
    title: `${TITLE} | ScholarGrid`,
    description: DESCRIPTION,
    publishedTime: "2026-12-05T00:00:00Z",
    modifiedTime: "2026-12-05T00:00:00Z",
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
    q: "What does Q1 mean for a journal?",
    a: "Q1 is a ranking within a subject category. A journal is Q1 when it sits in the top quarter of its category on a citation metric. The result depends on the database (Journal Citation Reports and Scopus-based SJR use different metrics and category definitions) and on the category chosen, so the same journal can be Q1 in one category and Q2 in another.",
  },
  {
    q: "Are submissions from outside the United States treated differently by US-based journals?",
    a: "There is no different yardstick for science and no stated disadvantage for authors outside the country. US-based mostly signals a set of operational conventions: an online manuscript system, ORCID IDs, funding and conflict statements, ethics declarations, and a data availability statement.",
  },
  {
    q: "Is \"data available on request\" enough for a top journal?",
    a: "No longer. Editors increasingly expect data and code in a repository that gives a persistent identifier, cited in the paper. If data cannot be shared because of privacy, commercial restrictions, or data use agreements, say so in the data availability statement, explain how researchers can obtain access, and provide summary or synthetic data if possible.",
  },
  {
    q: "Can I list ChatGPT or another AI tool as an author?",
    a: "No. ICMJE and COPE both hold that an AI tool cannot be an author, because authorship carries a responsibility that a tool cannot discharge. Authors remain accountable for all content, and most major publishers ask for the tool and its purpose to be disclosed.",
  },
  {
    q: "How should I write an AI disclosure statement?",
    a: "Keep it short, specific, and true. Name the tool and version, say what it was used for, and state what you did to verify the output. If AI contributed to code or analysis, add a sentence in Methods saying what was generated and how it was tested. Always check the journal's current policy first, because policies differ and keep changing.",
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
      datePublished: "2026-12-05",
      dateModified: "2026-12-05",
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
          name: "Publishing in US-Based Q1 Journals",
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
  { id: "q1", title: "What US-based Q1 does and does not tell you" },
  { id: "reading", title: "How a manuscript is read" },
  { id: "reproducibility", title: "Reproducibility" },
  { id: "integrity", title: "Research integrity" },
  { id: "ai-disclosure", title: "AI disclosure" },
  { id: "responding", title: "Responding to reviewers" },
  { id: "outside-us", title: "Notes for authors outside the US" },
  { id: "audit", title: "Pre-submission audit" },
  { id: "limits", title: "What this article can't settle" },
  { id: "faq", title: "FAQs" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/us-federal-research-compliance-ai-grant-writing",
    title: "US Federal Research Compliance: AI in Grant Writing",
    text: "Avoiding AI hallucinations and data privacy risks in NIH and NSF proposals.",
  },
  {
    href: "/blog/nsf-nih-ai-research-proposal-compliance-guide-2027",
    title: "NSF & NIH AI Research Proposal Compliance Guide (2027)",
    text: "A fuller walk-through of agency-by-agency generative AI rules for applicants.",
  },
  {
    href: "/blog/identify-a-real-research-gap",
    title: "How to Identify a Real Research Gap",
    text: "Frame a contribution that editors and reviewers can see in the first paragraph.",
  },
  {
    href: "/blog/ai-in-scientific-research",
    title: "AI in Scientific Research",
    text: "Where AI helps, where it fails, and how to use it responsibly.",
  },
];

/* ------------------------------------------------------------------ */
/* Template data                                                       */
/* ------------------------------------------------------------------ */

const DISCLOSURE_TEMPLATE = `During the preparation of this manuscript the authors used <tool name and version> to <specific purpose, e.g. improve the language and readability of text written by the authors>. The authors reviewed and edited all output and take full responsibility for the content of the publication. No generative AI tool was used to generate data, figures, or results.`;

const DISCLOSURE_HREF = `data:text/plain;charset=utf-8,${encodeURIComponent(
  DISCLOSURE_TEMPLATE
)}`;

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

/** Generic data table with caption, used for Tables 1 to 3 */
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

/** Pre-submission audit table with group header rows (Table 4) */
type AuditItem = { group: string } | { check: string; confirm: string };

const auditRows: AuditItem[] = [
  { group: "Manuscript" },
  {
    check: "Scope and fit",
    confirm:
      "The journal's aims, recent articles, and article type match your contribution.",
  },
  {
    check: "Reporting checklist",
    confirm: "The relevant guideline is followed and its checklist is completed.",
  },
  {
    check: "Claims and verbs",
    confirm: "Every conclusion is supported by the design and the data presented.",
  },
  {
    check: "Statistics",
    confirm: "Effect sizes, uncertainty, and multiplicity handling are reported.",
  },
  { group: "Reproducibility" },
  {
    check: "Data deposit",
    confirm:
      "Data are archived with a DOI, or the reason for restriction and an access route are stated.",
  },
  {
    check: "Code and environment",
    confirm:
      "Tagged release, pinned dependencies, seeds, and a README that runs from a clean machine.",
  },
  {
    check: "Fresh-machine test",
    confirm:
      "Someone outside the project has run the package and obtained the reported results.",
  },
  { group: "Ethics and integrity" },
  {
    check: "Approvals",
    confirm:
      "Ethics approval body, number, and date are stated; consent is described where relevant.",
  },
  {
    check: "Authorship",
    confirm:
      "Contributions are agreed in writing and described using a role taxonomy such as CRediT.",
  },
  {
    check: "Images and figures",
    confirm:
      "Raw images are available, with no undisclosed duplication or manipulation.",
  },
  {
    check: "Reviewer suggestions",
    confirm:
      "Institutional email addresses only, and no suggestion of collaborators or friends.",
  },
  {
    check: "Conflicts and funding",
    confirm:
      "Declarations and grant numbers are complete and consistent across forms.",
  },
  { group: "AI use" },
  {
    check: "Log kept",
    confirm: "Tool, version, date, purpose, and sections affected are recorded.",
  },
  {
    check: "Verification",
    confirm:
      "Every AI-assisted citation, number, and code path was checked by an author.",
  },
  {
    check: "Statement",
    confirm:
      "Wording matches the journal's policy and what actually happened.",
  },
  { group: "Submission" },
  {
    check: "Cover letter",
    confirm:
      "States the contribution, fit, related prior work, and any competing submissions.",
  },
  {
    check: "Consistency",
    confirm:
      "Numbers, names, and statements agree across the manuscript, forms, and archive.",
  },
];

function AuditTable() {
  return (
    <div className="my-7">
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <caption className="sr-only">Pre-submission audit</caption>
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
              {auditRows.map((row, i) =>
                "group" in row ? (
                  <tr
                    key={i}
                    className="border-b border-blue-100 bg-blue-50"
                  >
                    <th
                      scope="colgroup"
                      colSpan={2}
                      className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-900"
                    >
                      {row.group}
                    </th>
                  </tr>
                ) : (
                  <tr key={i} className="border-b border-slate-100 align-top bg-white">
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      ☐ {row.check}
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
        Table 4. Pre-submission audit.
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

const reviewerRows: React.ReactNode[][] = [
  [
    "Is the question significant for this journal's readers?",
    "Contribution framed only locally, or as a small increment on prior work.",
    "State the gap in the opening paragraph and say what changes if the result holds. Position against recent literature, not only established papers.",
  ],
  [
    "Do the methods support the claims?",
    "Underpowered design, missing controls, unclear sampling or selection.",
    "Justify the design and sample. Add sensitivity checks. State limits explicitly instead of leaving them for reviewers to find.",
  ],
  [
    "Is the statistical reasoning sound?",
    "Conclusions resting on a single p-value threshold, no effect sizes or intervals, multiplicity ignored.",
    <>
      Report effect sizes with uncertainty, pre-specify analyses where
      possible, and handle multiple comparisons openly <Cite n={2} />.
    </>,
  ],
  [
    "Can the work be repeated from the text?",
    "Missing parameters, vague preprocessing, unreported exclusions.",
    "Follow the relevant reporting guideline and submit its completed checklist (Table 2).",
  ],
  [
    "Do the data and code exist?",
    "\u201CAvailable on request\u201D with no deposit.",
    "Archive in a repository with a persistent identifier and cite it (Figure 1).",
  ],
  [
    "Do the conclusions follow?",
    "Causal language from observational data, extrapolation beyond the sample.",
    "Match each verb to the design. Keep results and interpretation in separate paragraphs.",
  ],
  [
    "Is the writing clear enough to evaluate?",
    "Language problems that obscure the argument.",
    "Use professional editing or careful self-editing, and disclose any AI or editing tool used (Table 3).",
  ],
];

const guidelineRows: React.ReactNode[][] = [
  ["Randomized controlled trial", "CONSORT 2010", <Cite key="c3" n={3} />],
  ["Systematic review or meta-analysis", "PRISMA 2020", <Cite key="c4" n={4} />],
  ["Cohort, case-control, or cross-sectional study", "STROBE", <Cite key="c5" n={5} />],
  ["Animal research", "ARRIVE 2.0", <Cite key="c6" n={6} />],
];

const aiUseRows: React.ReactNode[][] = [
  [
    "Spelling and grammar checkers",
    "Sometimes exempt. Check the policy.",
    "Tool name if the journal asks",
  ],
  [
    "Generative editing of your own text",
    "Usually disclose tool and purpose.",
    "Tool, version, date, and confirmation that meaning was checked",
  ],
  [
    "AI-drafted sections of text",
    "Frequently restricted, or disclosed in detail. Authors remain fully accountable.",
    "Avoid unless the policy clearly allows it",
  ],
  [
    "AI-assisted code or analysis",
    "Describe in Methods and share the code.",
    "What was generated, how it was reviewed and tested",
  ],
  [
    "AI-generated figures or images",
    "Commonly restricted. Permission may be required.",
    "Avoid unless the journal permits it",
  ],
  [
    "AI for literature search or summaries",
    "Treat as a search aid only.",
    <>
      Every reference verified at the source <Cite n={21} />
    </>,
  ],
  ["AI as author or as a cited source", "Not accepted.", "Not applicable"],
];

/* ------------------------------------------------------------------ */
/* References                                                          */
/* ------------------------------------------------------------------ */

const referenceList: React.ReactNode[] = [
  <>
    Amano, T., Ramírez-Castañeda, V., Berdejo-Espinola, V., et al. (2023). The
    manifold costs of being a non-native English speaker in science.{" "}
    <i>PLOS Biology, 21</i>(7), e3002184. <Doi d="10.1371/journal.pbio.3002184" />
  </>,
  <>
    Wasserstein, R. L., &amp; Lazar, N. A. (2016). The ASA statement on
    p-values: Context, process, and purpose. <i>The American Statistician,
    70</i>(2), 129–133. <Doi d="10.1080/00031305.2016.1154108" />
  </>,
  <>
    Schulz, K. F., Altman, D. G., &amp; Moher, D. (2010). CONSORT 2010
    statement: Updated guidelines for reporting parallel group randomised
    trials. <i>BMJ, 340</i>, c332. <Doi d="10.1136/bmj.c332" />
  </>,
  <>
    Page, M. J., McKenzie, J. E., Bossuyt, P. M., et al. (2021). The PRISMA 2020
    statement: An updated guideline for reporting systematic reviews.{" "}
    <i>BMJ, 372</i>, n71. <Doi d="10.1136/bmj.n71" />
  </>,
  <>
    von Elm, E., Altman, D. G., Egger, M., et al. (2007). The Strengthening the
    Reporting of Observational Studies in Epidemiology (STROBE) statement:
    Guidelines for reporting observational studies. <i>BMJ, 335</i>, 806–808.{" "}
    <Doi d="10.1136/bmj.39335.541782.AD" />
  </>,
  <>
    Percie du Sert, N., Hurst, V., Ahluwalia, A., et al. (2020). The ARRIVE
    guidelines 2.0: Updated guidelines for reporting animal research.{" "}
    <i>PLOS Biology, 18</i>(7), e3000410. <Doi d="10.1371/journal.pbio.3000410" />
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
    Brand, A., Allen, L., Altman, M., Hlava, M., &amp; Scott, J. (2015). Beyond
    authorship: Attribution, contribution, collaboration, and credit.{" "}
    <i>Learned Publishing, 28</i>(2), 151–155. <Doi d="10.1087/20150211" />
  </>,
  <>
    Baker, M. (2016). 1,500 scientists lift the lid on reproducibility.{" "}
    <i>Nature, 533</i>, 452–454. <Doi d="10.1038/533452a" />
  </>,
  <>
    Stodden, V., Seiler, J., &amp; Ma, Z. (2018). An empirical analysis of
    journal policy effectiveness for computational reproducibility.{" "}
    <i>Proceedings of the National Academy of Sciences, 115</i>(11), 2584–2589.{" "}
    <Doi d="10.1073/pnas.1708290115" />
  </>,
  <>
    Sandve, G. K., Nekrutenko, A., Taylor, J., &amp; Hovig, E. (2013). Ten
    simple rules for reproducible computational research.{" "}
    <i>PLOS Computational Biology, 9</i>(10), e1003285.{" "}
    <Doi d="10.1371/journal.pcbi.1003285" />
  </>,
  <>
    Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J., et al. (2016). The FAIR
    Guiding Principles for scientific data management and stewardship.{" "}
    <i>Scientific Data, 3</i>, 160018. <Doi d="10.1038/sdata.2016.18" />
  </>,
  <>
    Nosek, B. A., Alter, G., Banks, G. C., et al. (2015). Promoting an open
    research culture. <i>Science, 348</i>(6242), 1422–1425.{" "}
    <Doi d="10.1126/science.aab2374" />
  </>,
  <>
    Smith, A. M., Katz, D. S., &amp; Niemeyer, K. E. (2016). Software citation
    principles. <i>PeerJ Computer Science, 2</i>, e86.{" "}
    <Doi d="10.7717/peerj-cs.86" />
  </>,
  <>
    Bik, E. M., Casadevall, A., &amp; Fang, F. C. (2016). The prevalence of
    inappropriate image duplication in biomedical research publications.{" "}
    <i>mBio, 7</i>(3), e00809-16. <Doi d="10.1128/mBio.00809-16" />
  </>,
  <>
    Haug, C. J. (2015). Peer-review fraud: Hacking the scientific publication
    process. <i>New England Journal of Medicine, 373</i>, 2393–2395.{" "}
    <Doi d="10.1056/NEJMp1512330" />
  </>,
  <>
    Committee on Publication Ethics. (2023).{" "}
    <i>Position statement: Authorship and AI tools.</i>{" "}
    <Ext href="https://publicationethics.org">https://publicationethics.org</Ext>{" "}
    (No DOI assigned. Use the current version.)
  </>,
  <>
    Thorp, H. H. (2023). ChatGPT is fun, but not an author. <i>Science,
    379</i>(6630), 313. <Doi d="10.1126/science.adg7879" />
  </>,
  <>
    Nature editorial. (2023). Tools such as ChatGPT threaten transparent
    science; here are our ground rules for their use. <i>Nature, 613</i>, 612.{" "}
    <Doi d="10.1038/d41586-023-00191-1" />
  </>,
  <>
    Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., &amp; Zou, J. (2023). GPT
    detectors are biased against non-native English writers.{" "}
    <i>Patterns, 4</i>(7), 100779. <Doi d="10.1016/j.patter.2023.100779" />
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
                <time dateTime="2026-12-05">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Clock size={14} aria-hidden="true" />
                17 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              Publishing in US-Based Q1 Journals: Navigating Reviewer
              Expectations, Reproducibility, and AI Disclosure
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-blue-100/90 sm:text-lg sm:leading-8">
              Most manuscripts are not rejected for poor science. They are
              rejected for poor packaging. What editors and reviewers expect,
              how to build a reproducibility package, and how to disclose AI
              use, with a checklist to run before you submit.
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
                    Editors and reviewers are asking three questions:{" "}
                    <strong>can I trust what was done, can I check it, and
                    does the author stand behind it.</strong>
                  </>,
                  <>
                    &ldquo;Available on request&rdquo; is no longer adequate.
                    Archive data and code with a persistent identifier, or
                    explain the restriction and the route to access.
                  </>,
                  <>
                    An AI tool cannot be an author. Disclose the tool, its
                    purpose, and how you verified the output, and read the
                    target journal&apos;s current policy first.
                  </>,
                ]}
              />
            </section>

            {/* Introduction */}
            <p className={P}>
              Most manuscripts are rejected from top-tier US journals not
              necessarily because of poor science, but because of poor
              packaging of the research. Poor packaging means missing items
              such as a reporting checklist, a data statement that says
              &ldquo;available upon request&rdquo;, a statistical claim
              stronger than the study design allows, and unexplained use of
              AI. Editors read many papers daily, and a query caused by the
              absence of a key element is grounds for rejection.
            </p>

            <p className={`${P} mt-4`}>
              This article covers what journal editors and reviewers in the US
              expect, how to put together a reproducibility package that
              stands up to skepticism, and how to make your AI use
              transparent, given that most major publishers now have a policy.
              It finishes with a pre-submission checklist you can run against
              your manuscript. The points are fairly general. The instructions
              to authors of the specific journal you hope to appear in take
              precedence, and this area is in flux. If you are still shaping
              the contribution itself, start with our guide on how to{" "}
              <Int href="/blog/identify-a-real-research-gap">
                identify a real research gap
              </Int>
              , because packaging cannot rescue a paper without a clear
              contribution.
            </p>

            {/* 01 */}
            <NumberedHeading id="q1" num="01">
              What &ldquo;US-based Q1&rdquo; does and does not tell you
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Q1 is a ranking within a subject category. A journal is Q1 when
              it sits in the top quarter of its category on a citation metric.
              The result depends on the database (Journal Citation Reports and
              Scopus-based SJR use different metrics and category definitions)
              and on the category chosen, so the same journal can be Q1 in one
              category and Q2 in another. Quartile is a screening tool for
              institutions and funders. It says little about whether a
              particular journal suits your paper.
            </p>

            <p className={`${P} mt-4`}>
              US-based typically refers to the publisher or editorial office
              having a base in the United States. It does not mean that
              science is assessed by a different yardstick, or that
              submissions from outside the country are at a disadvantage.
              Rather, it suggests a bundle of operational conventions that
              US-based publishers have generally come to adopt: submission
              through an online manuscript system, ORCID IDs, statements of
              funding and of conflicts, ethics declarations, and a statement
              regarding data availability.
            </p>

            <p className={`${P} mt-4`}>
              Choose a journal based on its scope and audience. Examine the
              last two years of its articles, see which article types are
              accepted, and note how articles on your topic have recently been
              framed. No matter how good a paper is, if the scope is wrong it
              will be rejected at triage.
            </p>

            {/* 02 */}
            <NumberedHeading id="reading" num="02">
              How a manuscript is read: the editor first, then reviewers
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Triage comes before peer review. The triage editor assesses
              scope and obvious importance to the journal&apos;s readers, the
              completeness of the submission, and its ethical status. Many
              manuscripts do not get past triage. Your abstract and cover
              letter do most of the work at this stage. The cover letter
              should be succinct and to the point: what the contribution is,
              why the journal&apos;s readers need it, how it differs from your
              nearest previous publication, and whether any related
              manuscripts are being submitted elsewhere. Flattery does not
              help.
            </p>

            <p className={`${P} mt-4`}>
              Reviewers then tend to ask a relatively stable set of questions.
              Table 1 presents them together with the weaknesses that
              frequently attract criticism and the actions that can be taken
              beforehand. The objective of the right-hand column is not to
              placate reviewers, but to remove objections that could have been
              anticipated so that the review can focus on the essence of the
              work.
            </p>

            <DataTable
              caption="Table 1. What reviewers probe, where manuscripts are weak, and how to pre-empt it"
              headers={[
                "Reviewer question",
                "Typical weakness",
                "How to pre-empt it",
              ]}
              rows={reviewerRows}
              minWidth={720}
            />

            <p className={P}>
              The statistics line is worth a comment. The American Statistical
              Association&apos;s statement on p-values stresses that a p-value
              is not a measure of the probability that a hypothesis is true,
              and that scientific conclusions should not rest on whether a
              number passes a threshold <Cite n={2} />. Reviewers at top-tier
              journals increasingly expect effect sizes with intervals, an
              explicit distinction between analyses that were pre-registered
              and analyses that were not, and candid handling of the
              multiple-testing problem. A submission whose key claim rests on
              a single p-value close to the threshold can expect to receive a
              request to re-analyse.
            </p>

            <SubHeading>Use the reporting guideline for your study type</SubHeading>

            <p className={`${P} mt-4`}>
              A reporting guideline is a list of what a reader needs to know
              to appraise and replicate the research. Many US journals require
              the completed checklist on submission, and reviewers use it to
              identify what may have been left out. There are numerous
              guidelines, and the EQUATOR Network maintains a searchable
              library of them. Four common ones are shown in Table 2.
            </p>

            <DataTable
              caption="Table 2. Common reporting guidelines"
              headers={["Study type", "Guideline", "Reference"]}
              rows={guidelineRows}
              minWidth={480}
            />

            <SubHeading>Authorship and contribution statements</SubHeading>

            <p className={`${P} mt-4`}>
              General and medical journals mostly follow the ICMJE standards
              of authorship: a substantial contribution to the research,
              drafting or critical revision, final approval of the
              publication, and accountability for the work <Cite n={7} />.
              Authorship disputes tend to arise at the worst possible moment,
              typically after reviewer comments arrive. Agree authorship and
              author order in writing before submission. Many publishers
              request contributor statements, and the CRediT taxonomy, with
              its fourteen defined contribution roles, provides a useful
              standardized vocabulary for them <Cite n={8} />.
            </p>

            {/* 03 */}
            <NumberedHeading id="reproducibility" num="03">
              Reproducibility: what reviewers can now check
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Studies that cannot be reproduced are no longer only an academic
              worry. In a large survey, many researchers reported that they
              had tried and failed to reproduce other people&apos;s results{" "}
              <Cite n={9} />. Journals have responded with policies requiring
              data and code to be shared at submission, though the evidence
              suggests these policies have had limited effect. One empirical
              study of such policies for computational results found that
              making data available is only part of the challenge of
              reproducing a published article <Cite n={10} />. Editors have
              noticed, and simply stating that data are available on request
              is no longer seen as adequate.
            </p>

            <p className={`${P} mt-4`}>
              Three often-confused concepts need to be separated.
              Repeatability is when the same group obtains the same results
              again. Computational reproducibility is when another person can
              take your code and data and run them to recreate your reported
              statistics. Replication is when independent researchers obtain
              the same result with new data. Reviewers will test for the
              second, which is where your software package gets evaluated.
            </p>

            <SubHeading>Build the package in layers</SubHeading>

            <p className={`${P} mt-4`}>
              Figure 1 shows the layers. Each has typical failure modes, and a
              reviewer trying to run a package will usually meet the weakest
              layer first.
            </p>

            <Figure
              src="/blogs/fig78.png"
              alt="The reproducibility stack: data, code, environment, documentation and archive layers, each depending on those beneath it"
              width={1156}
              height={794}
              maxW="max-w-2xl"
              caption="Figure 1. The reproducibility stack. Each layer depends on those beneath it, and the archive layer is what gives the manuscript a permanent, citable pointer."
            />

            <BulletList
              items={[
                <>
                  <strong>Data.</strong> If possible, upload raw data along
                  with the processed datasets used for tables and figures.
                  When data cannot be shared, for example because of privacy
                  concerns, commercial restrictions, or data use agreements,
                  say so in your data availability statement. Then state how
                  other researchers can obtain the data and, if possible,
                  provide summary or synthetic data so the code can be run.
                  The deposit should meet the FAIR standard: findable,
                  accessible, interoperable, and reusable <Cite n={12} />.
                </>,
                <>
                  <strong>Code.</strong> Put it under version control and tag
                  the exact release that produced the submitted results. Like
                  any authored work, software has authors and can be cited,
                  and the software citation principles explain how{" "}
                  <Cite n={14} />.
                </>,
                <>
                  <strong>Environment.</strong> Note the package versions,
                  operating system, and hardware where it matters. A lock file
                  or a container secures this. Seed the random number
                  generators, and for methods that are inherently
                  non-deterministic (many GPU-based calculations, for
                  example), report results over a number of runs rather than
                  from a single run.
                </>,
                <>
                  <strong>Documentation.</strong> A README that says what the
                  package does, how to use it, how long it takes, and what its
                  outputs are. Provide one command or notebook that runs the
                  entire analysis from start to finish.
                </>,
                <>
                  <strong>Archive.</strong> Deposit the package in a repository
                  that provides a stable identifier, and cite it in the paper.
                  A link to your own website or a private repository is not an
                  archive.
                </>,
              ]}
            />

            <p className={`${P} mt-5`}>
              <i>Ten Simple Rules for Reproducible Computational Research</i>{" "}
              remains a valuable primer, especially its advice to avoid manual
              manipulation of data and to save all intermediate results{" "}
              <Cite n={11} />. Many journals implement one or more tiers of
              the TOP guidelines on data citation, data and code transparency,
              and preregistration <Cite n={13} />. Find out which tier your
              target journal requires.
            </p>

            <p className={`${P} mt-4`}>
              Try running the package on a clean computer before you submit,
              or better, have someone uninvolved in the project run it for
              you. This simple exercise will uncover more problems than any
              amount of proofreading, and it puts you in a strong position
              during revision, because you can answer a reviewer&apos;s
              skepticism about your results by pointing to the archive.
            </p>

            {/* 04 */}
            <NumberedHeading id="integrity" num="04">
              Research integrity: the issues that end submissions
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              A minority of integrity issues account for the bulk of
              retractions and immediate rejections, and editors know them
              well. Image manipulation is the most studied. Screening of
              biomedical publications found a small but significant
              proportion of papers with inappropriate image duplication{" "}
              <Cite n={15} />. Retain the original image files, apply any
              adjustments evenly to the entire image, and state them.
            </p>

            <p className={`${P} mt-4`}>
              Reviewer suggestions are another trap. Some journals that asked
              authors to suggest reviewers received fake reviewer names and
              email addresses, created by authors to obtain favorable reviews
              of their own papers, a phenomenon well documented in the
              medical literature <Cite n={16} />. Suggest genuine, independent
              reviewers using their institutional rather than personal email
              addresses, and exclude collaborators, mentors, and close
              friends. A few basic rules belong on this and every list: do
              not submit the same paper to several journals at the same time,
              do not recycle your own text without citing it, do not pay for
              authorship, and be upfront if you used a commercial editing
              service. Editors work on the assumption that authors behave
              properly, and one indiscretion can taint the progress of a
              manuscript.
            </p>

            {/* 05 */}
            <NumberedHeading id="ai-disclosure" num="05">
              AI disclosure: what the major bodies say and what to record
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              There is consensus around a small set of basics. An AI tool is
              not an author, because authorship entails a degree of
              responsibility that an AI cannot discharge. ICMJE recommends as
              much and asks authors to declare AI-assisted technologies used
              in preparing a submission, with the authors remaining
              responsible for all content <Cite n={7} />. COPE takes the same
              position on authorship and AI tools <Cite n={17} />. Beyond
              these basics, publisher policies vary in nature and in
              specificity. An early editorial in <i>Science</i> stated that
              text or figures generated by AI tools could not be included
              without explicit permission from the editors <Cite n={18} />.{" "}
              <i>Nature</i> states more simply that language models should not
              be credited as authors and that their use should be reported in
              the Methods or an analogous section <Cite n={19} />. Each of
              those policies has evolved since, which underlines the need to
              look up the current policy, not a cached one. For broader
              context on where AI helps research and where it fails, see our
              guide to{" "}
              <Int href="/blog/ai-in-scientific-research">
                AI in scientific research
              </Int>
              .
            </p>

            <p className={`${P} mt-4`}>
              Table 3 turns this into a practical tool. It is a generalization
              across publishers and a guide to reading their own instructions,
              and it should not be treated as a replacement for them.
            </p>

            <DataTable
              caption="Table 3. Typical expectations by type of AI use (generalization; confirm with the journal)"
              headers={["Use", "Typical expectation", "What to record"]}
              rows={aiUseRows}
              minWidth={680}
            />

            <SubHeading>Hallucinated citations and the author&apos;s accountability</SubHeading>

            <p className={`${P} mt-4`}>
              References and data points are the responsibility of the
              authors, however the draft was produced. Language models can
              generate bibliographic entries that look plausible but are often
              fabricated. One investigation of a popular chatbot found that a
              significant proportion of the citations in its output were
              fabricated or erroneous, at rates that differed between model
              versions <Cite n={21} />. Even a single fabricated source
              contaminates the credibility of an entire reference list.
              Download references from a database or the publisher&apos;s
              website, and confirm that the source says what the sentence
              claims. We cover the same habit for grant applications in our{" "}
              <Int href="/blog/us-federal-research-compliance-ai-grant-writing">
                US federal research compliance checklist for AI in grant writing
              </Int>
              , and the agency rules in the{" "}
              <Int href="/blog/nsf-nih-ai-research-proposal-compliance-guide-2027">
                NSF and NIH AI research proposal compliance guide
              </Int>
              .
            </p>

            <SubHeading>Language editing, non-native authors, and detection tools</SubHeading>

            <p className={`${P} mt-4`}>
              Many non-native English writers face extra burdens in publishing{" "}
              <Cite n={1} />, and some use AI to help with wording. If the
              journal asks for disclosure, this is a justifiable use, provided
              the writer verifies that the intended meaning is intact. There
              are two caveats. First, a tool that improves phrasing can change
              what a writer is actually claiming, for instance by softening a
              hedge, so every change should be considered carefully. Second,
              some automated detection tools, though not infallible, tend to
              treat the writing of non-native English authors as
              machine-generated <Cite n={20} />. The prudent approach is
              accurate disclosure: keep dated versions and version histories,
              be specific in your disclosure statement, and do not try to
              obscure any use.
            </p>

            <p className={`${P} mt-4`}>
              Confidentiality works in both directions. If you review for a
              journal, do not upload a manuscript to a public AI tool, which
              ICMJE guidance also advises against <Cite n={7} />. The same
              logic applies to your own unpublished manuscript and data. If a
              tool may retain or learn from what you type, treat the input as
              a disclosure.
            </p>

            <Figure
              src="/blogs/fig79.png"
              alt="Decision path for AI disclosure in a journal manuscript, from the type of AI use to the policy to check and the statement to write"
              width={1187}
              height={1302}
              maxW="max-w-lg"
              caption="Figure 2. A decision path for AI disclosure. The path reflects common journal policies and is meant as a prompt to read the specific policy, not as a rule that replaces it."
            />

            <p className={P}>
              A disclosure statement should be short, specific, and true. Name
              the tool, its purpose, and what you did to verify the output.
            </p>

            <div className="my-6 overflow-hidden rounded-xl border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">
                  ai-disclosure-statement-template.txt
                </p>
                <a
                  href={DISCLOSURE_HREF}
                  download="ai-disclosure-statement-template.txt"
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
              Write this only if each sentence is accurate for your paper. If
              AI contributed to code or analysis, add a sentence in Methods
              stating what was generated and how it was tested.
            </p>

            {/* 06 */}
            <NumberedHeading id="responding" num="06">
              Responding to reviewers
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Many decent papers are won or lost during revision. A response
              letter should be structured, thorough, and polite. Repeat the
              reviewer&apos;s comment, answer it directly, and say where the
              change was made in the manuscript by giving the page and line
              number. If you disagree with a comment, respond courteously and
              support your position with evidence, not justification. If a
              reviewer asks for an experiment that cannot be carried out,
              explain why, suggest alternative data or analysis, and
              acknowledge the limitation in the Discussion.
            </p>

            <div className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-5 py-5 text-[14px] leading-[1.8] text-slate-700">
              <p>
                <strong className="text-slate-900">Reviewer 2, Comment 3:</strong>{" "}
                &ldquo;The robustness of the main effect to the choice of
                baseline is unclear.&rdquo;
              </p>
              <p className="mt-3">
                <strong className="text-slate-900">Response:</strong> We thank
                the reviewer for this point. We repeated the analysis using
                three alternative baselines (new Supplementary Table S4) and
                the main effect is directionally unchanged, although the
                estimate is smaller under baseline C. We now state this in the
                Results (p. 9, lines 212-220) and discuss the dependence on
                baseline choice as a limitation (p. 14, lines 301-306). The
                updated scripts are in the archive (release v1.2).
              </p>
            </div>

            <p className={P}>
              Keep the archive and the manuscript in step. Any additional
              analysis done during revision should go into the repository
              under a new tagged release, with the archive DOI updated before
              the final version is submitted. The manuscript is still
              unpublished at this stage, so the data practices described above
              still apply.
            </p>

            {/* 07 */}
            <NumberedHeading id="outside-us" num="07">
              Practical notes for authors outside the United States
            </NumberedHeading>

            <BulletList
              items={[
                <>
                  <strong>Ethics approval.</strong> Journals normally accept
                  approval from the ethics committee of the authors&apos; own
                  institution or country. State the committee, approval
                  number, and date. If your setting has no formal committee for
                  the work, explain what review took place and follow
                  recognized ethical principles for the type of study.
                </>,
                <>
                  <strong>Data protection.</strong> Sharing data from
                  participants in jurisdictions with strong privacy rules, such
                  as the European Union under the GDPR, can require
                  anonymization, consent for sharing, or controlled access.
                  Plan this before you collect data, not after reviewers ask.
                </>,
                <>
                  <strong>Context for international readers.</strong> If your
                  setting involves a specific regulatory, clinical, or
                  institutional environment, explain it in a sentence or two. A
                  reviewer unfamiliar with your system may otherwise misread
                  the design or the relevance.
                </>,
                <>
                  <strong>Fees.</strong> Open access publishing charges vary
                  widely. Check for waivers, discounts, and institutional
                  agreements through your library before choosing a venue, and
                  do not select a journal on the strength of an unsolicited
                  email.
                </>,
                <>
                  <strong>Editing services.</strong> Professional editing is
                  fine, and disclosing it where required is better than
                  leaving it unmentioned. Be cautious of any service that
                  offers to guarantee acceptance or to supply authorship, which
                  are signs of a paper mill.
                </>,
              ]}
            />

            {/* 08 */}
            <NumberedHeading id="audit" num="08">
              Pre-submission audit
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              Use Figure 3 to see where each checkpoint sits in the pathway,
              and Table 4 to confirm each item before you press submit.
            </p>

            <Figure
              src="/blogs/fig80.png"
              alt="Pathway from journal selection to acceptance, showing where reproducibility materials and AI disclosure are checked or tested"
              width={1187}
              height={1333}
              maxW="max-w-lg"
              caption="Figure 3. The path from journal selection to acceptance, with the points at which reproducibility materials and AI disclosure are checked or tested."
            />

            <AuditTable />

            {/* 09 */}
            <NumberedHeading id="limits" num="09">
              What this article cannot settle
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              It cannot tell you what a particular editor will decide, and it
              cannot replace the instructions of your target journal, which are
              the controlling document. Publisher AI policies in particular
              have been revised repeatedly since 2023, and some differ between
              a publisher&apos;s titles. Confirm the version in force on your
              submission date and save a copy with your records. The guidance
              on statistics and reporting reflects widely shared standards,
              but fields differ, and a mathematics journal, a clinical
              journal, and a computer science venue will each weigh the same
              checklist differently.
            </p>

            <p className={`${P} mt-4`}>
              The thread running through all of it is simple. Editors and
              reviewers are trying to answer three questions: can I trust what
              was done, can I check it, and does the author stand behind it. A
              manuscript that makes those answers easy to find is easier to
              accept, wherever its author works.
            </p>

            {/* FAQ */}
            <NumberedHeading id="faq" num="10">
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
                Packaging is one part of a strong submission. Continue with the
                rest of the Knowledge Library for compliance guidance, AI tool
                reviews, and manuscript preparation.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog/us-federal-research-compliance-ai-grant-writing"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Read the federal compliance checklist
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

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-900">
                  <Download size={18} aria-hidden="true" />
                </div>

                <p className="font-serif text-lg font-bold text-slate-950">
                  AI disclosure statement template
                </p>

                <p className="mt-2 text-[13px] leading-[1.8] text-slate-600">
                  The wording used in this guide. Adapt it so every sentence
                  is true for your paper, and check it against the
                  journal&apos;s policy.
                </p>

                <a
                  href={DISCLOSURE_HREF}
                  download="ai-disclosure-statement-template.txt"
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
              <li><Link href={SLUG} className="transition hover:text-white">Publishing in US-Based Q1 Journals</Link></li>
              <li><Link href="/blog/us-federal-research-compliance-ai-grant-writing" className="transition hover:text-white">US Federal Research Compliance: AI in Grant Writing</Link></li>
              <li><Link href="/blog/nsf-nih-ai-research-proposal-compliance-guide-2027" className="transition hover:text-white">NSF &amp; NIH AI Compliance Guide</Link></li>
              <li><Link href="/blog/identify-a-real-research-gap" className="transition hover:text-white">Identify a Real Research Gap</Link></li>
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