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

const SLUG = "/blog/structure-q1-journal-paper-pass-desk-review";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const TITLE =
  "How to Structure a Q1 Journal Paper That Passes Initial Desk Review Without Delays";
const DESCRIPTION =
  "What editors check at desk review, how they read a manuscript, the order to build a paper in, section-by-section advice, a cover letter template, and a readiness scorecard.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "desk review journal",
    "structure a Q1 journal paper",
    "desk rejection reasons",
    "journal cover letter template",
    "manuscript submission package",
    "how to write a research paper abstract",
    "pre-submission checklist manuscript",
    "paper structure hourglass",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "ScholarGrid",
    title: `${TITLE} | ScholarGrid`,
    description: DESCRIPTION,
    publishedTime: "2026-12-06T00:00:00Z",
    modifiedTime: "2026-12-06T00:00:00Z",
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
    q: "What is desk review?",
    a: "Desk review is the first gate a manuscript passes, before any reviewers are involved. An editor or editorial assistant checks whether the paper fits the journal, whether the contribution will interest its readers, whether the submission is complete and correctly formatted, and whether any integrity concerns arise. It can end in a quick rejection or in a return for technical fixes.",
  },
  {
    q: "What are the most common reasons for desk rejection?",
    a: "Seven causes come up most often: the paper is outside the journal's scope, the novelty is unclear, the methods do not support the claim, the submission is incomplete, the writing is unclear, there are integrity flags, or the format does not follow the author instructions. These reflect editorial practice and editor comments, not recorded frequencies, so use them as a tool and let the target journal's guidelines take precedence.",
  },
  {
    q: "In what order should I write a research paper?",
    a: "Write in a different order from the one in which the paper is read. Finalize the claim and outline, arrange the figures and tables, then write the results, methods, and discussion. Leave the introduction, abstract, and title until last, because they are what an editor sees first and are the easiest to do badly if written too early.",
  },
  {
    q: "What should a cover letter include?",
    a: "Keep it to one page. State the contribution, explain why the paper suits the journal's readership, name the closest related work and how yours differs, disclose any related manuscript or preprint, and confirm the required declarations. Flattering the journal adds nothing.",
  },
  {
    q: "How can I test whether my paper is ready for desk review?",
    a: "Run the five-minute test. Give a colleague only the title, abstract, figures, and the last paragraph of the introduction, and ask them to state what you claim, what gap it fills, and what evidence supports it. If they cannot, the structure needs more work. Then go through the scorecard in Table 3.",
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
      datePublished: "2026-12-06",
      dateModified: "2026-12-06",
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
          name: "Structure a Q1 Paper to Pass Desk Review",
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
  { id: "desk-review", title: "What desk review actually checks" },
  { id: "first-reader", title: "Think like the first reader" },
  { id: "structure", title: "A structure that carries the argument" },
  { id: "sections", title: "Section by section" },
  { id: "cover-letter", title: "The cover letter" },
  { id: "package", title: "The submission package" },
  { id: "scorecard", title: "Readiness scorecard" },
  { id: "limits", title: "What this guide can't settle" },
  { id: "faq", title: "FAQs" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/paper-rejection-reasons",
    title: "Common Reasons Engineering Manuscripts Get Rejected",
    text: "The usual causes of desk rejection and methodological weaknesses, with fixes.",
  },
  {
    href: "/blog/formatting-guide",
    title: "Formatting Engineering Manuscripts for Elsevier & IEEE",
    text: "Templates, section structure, equations, reference styles, and figure requirements.",
  },
  {
    href: "/blog/q1-q2-manuscript-formatting-avoid-rejection",
    title: "Q1/Q2 Manuscript Formatting Pitfalls",
    text: "Frequent formatting mistakes, journal requirements, and reference management.",
  },
  {
    href: "/blog/fast-review-q1-q2-journals",
    title: "Finding Fast-Review Q1/Q2 Journals",
    text: "Shortlist, verify, and rank journals by quartile, real review times, and legitimacy.",
  },
];

/* ------------------------------------------------------------------ */
/* Template data                                                       */
/* ------------------------------------------------------------------ */

const WEAK_ABSTRACT = `This study investigates the relationship between X and Y. The results show that X is important for Y. Implications are discussed.`;

const STRONG_ABSTRACT = `Existing methods for Y fail under [condition], which limits [application]. We develop [method], which [key idea in plain terms]. Across [n participants or datasets], [method] reduced [outcome] by [effect size, interval] relative to [named baseline]. The result held under [robustness check] but not when [limit]. This suggests [implication, stated as strongly as the evidence allows].`;

const COVER_LETTER = `Dear Dr <Editor surname>,

We submit "<Title>" for consideration as a <article type> in <Journal>.

Contribution. <One sentence: what we show, how, and the main result.>

Why this journal. <One or two sentences linking the work to the journal's scope and to recent articles it has published on the topic.>

Relation to prior work. <Closest studies, and what is new here. Mention any related preprint or submission.>

Declarations. This work has not been published and is not under consideration elsewhere. All authors approved the submission. Ethics approval, data and code availability, funding, conflicts, and AI use are declared in the manuscript.

Suggested reviewers: <names and institutional contact details of independent experts, with a sentence on expertise>.

Sincerely,
<Corresponding author>`;

const COVER_LETTER_HREF = `data:text/plain;charset=utf-8,${encodeURIComponent(
  COVER_LETTER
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

/** One-line summary under each section heading */
function InShort({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 rounded-r-lg border-l-4 border-blue-800 bg-blue-50/60 px-4 py-3 text-[15px] italic leading-[1.8] text-slate-700">
      <strong className="not-italic text-blue-950">In short:</strong>{" "}
      {children}
    </p>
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

/** Readiness scorecard with group header rows (Table 3) */
type ScoreItem = { group: string } | { check: string; confirm: string };

const scoreRows: ScoreItem[] = [
  { group: "Fit and contribution" },
  {
    check: "Scope",
    confirm:
      "I can point to two recent articles in this journal that are close to mine.",
  },
  {
    check: "One-sentence claim",
    confirm:
      "I can state the contribution in one sentence: what we show, how, and why it matters.",
  },
  {
    check: "Named gap",
    confirm: "The introduction names specific prior work and the specific gap.",
  },
  { group: "Evidence and structure" },
  {
    check: "Claim and design",
    confirm: "The strength of every conclusion matches the study design.",
  },
  {
    check: "Guideline",
    confirm:
      "The relevant reporting guideline is followed and its checklist is complete.",
  },
  {
    check: "Figures",
    confirm: "Each main figure supports one claim and can be read without the text.",
  },
  {
    check: "Limitations",
    confirm: "The limitations are specific and appear in the Discussion.",
  },
  { group: "Package and integrity" },
  {
    check: "Statements",
    confirm:
      "Ethics, funding, conflicts, authorship, data and code, and AI statements are complete.",
  },
  {
    check: "References",
    confirm:
      "Every reference has been checked at the source, and none came unchecked from an AI tool.",
  },
  {
    check: "Similarity and images",
    confirm:
      "Text overlap with earlier work is cited, and original image files are saved.",
  },
  {
    check: "Cover letter",
    confirm:
      "It states the contribution, the fit, related work, and any related submission.",
  },
  { group: "The outside check" },
  {
    check: "Five-minute test",
    confirm:
      "A colleague who has read only the title, abstract, figures, and last introduction paragraph can state the claim and the evidence.",
  },
];

function ScoreTable() {
  return (
    <div className="my-7">
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <caption className="sr-only">Pre-submission scorecard</caption>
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
              {scoreRows.map((row, i) =>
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
        Table 3. Pre-submission scorecard.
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

const rejectionRows: React.ReactNode[][] = [
  [
    "1. Outside the journal's scope",
    "The topic, method, or article type does not match the journal's aims, or readers would not recognise the paper as theirs.",
    "Read the aims and the last two years of articles. Match the article type. Name the intended readership in the cover letter.",
  ],
  [
    "2. Unclear novelty",
    "The contribution looks like a small step, or the paper does not engage with the closest recent work.",
    "State the gap in specific terms, compare with named recent studies, and say what changes if your result holds.",
  ],
  [
    "3. Methods do not support the claim",
    "The design, sample, or analysis does not match the strength of the conclusion.",
    "Fit the claim to the design, justify the sample, report limits, and follow the reporting guideline for your study type.",
  ],
  [
    "4. Incomplete submission",
    "Missing checklist, ethics statement, data availability statement, funding or conflict declaration.",
    "Prepare the full package before you open the submission system (Table 2).",
  ],
  [
    "5. Unclear writing",
    "A vague abstract, claims buried in the text, or language that obscures meaning.",
    "State the claim in the first lines of the abstract. Have someone outside the project read it. Check any AI-assisted editing line by line.",
  ],
  [
    "6. Integrity flags",
    "High text similarity, image anomalies, undisclosed AI use, or suspicious reviewer suggestions.",
    "Quote and cite properly, keep original images, disclose tool use, and suggest only independent reviewers.",
  ],
  [
    "7. Format non-compliance",
    "Wrong template, excess length, missing sections, or inconsistent reference style.",
    "Follow the author instructions literally and check length and reference format before uploading.",
  ],
];

const packageRows: React.ReactNode[][] = [
  [
    "Reporting checklist",
    "Lets the editor judge completeness at a glance.",
    "The completed checklist for your study type, with page references.",
  ],
  [
    "Ethics statement",
    "Confirms legal and ethical compliance.",
    "Approving committee, approval number and date, and a note on consent.",
  ],
  [
    "Authorship and contributions",
    <>
      Establishes accountability. ICMJE sets common criteria <Cite n={16} />,
      and the CRediT taxonomy supplies standard role labels <Cite n={17} />.
    </>,
    "An agreed author list and a role for each author.",
  ],
  [
    "Funding and conflicts",
    "Transparency about influence.",
    "Grant numbers, funder roles, and a declaration from every author.",
  ],
  [
    "Data and code availability",
    "Shows that results can be checked.",
    "A repository DOI, or a stated reason for restriction with an access route.",
  ],
  [
    "AI declaration",
    <>
      Meets publisher policy. AI tools cannot be authors, and use must be
      disclosed <Cite n={16} />, <Cite n={18} />.
    </>,
    "Tool, purpose, and how an author verified the output.",
  ],
  [
    "Figures and supplements",
    "Poor files slow technical checks.",
    "Editable source files, legible fonts, and captions that stand alone.",
  ],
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
    Mensh, B., &amp; Kording, K. (2017). Ten simple rules for structuring
    papers. <i>PLOS Computational Biology, 13</i>(9), e1005619.{" "}
    <Doi d="10.1371/journal.pcbi.1005619" />
  </>,
  <>
    Whitesides, G. M. (2004). Whitesides&apos; group: Writing a paper.{" "}
    <i>Advanced Materials, 16</i>(15), 1375–1377.{" "}
    <Doi d="10.1002/adma.200400767" />
  </>,
  <>
    Boutron, I., Dutton, S., Ravaud, P., &amp; Altman, D. G. (2010). Reporting
    and interpretation of randomized controlled trials with statistically
    nonsignificant results for primary outcomes. <i>JAMA, 303</i>(20),
    2058–2064. <Doi d="10.1001/jama.2010.651" />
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
    Wasserstein, R. L., &amp; Lazar, N. A. (2016). The ASA statement on
    p-values: Context, process, and purpose. <i>The American Statistician,
    70</i>(2), 129–133. <Doi d="10.1080/00031305.2016.1154108" />
  </>,
  <>
    Nosek, B. A., Ebersole, C. R., DeHaven, A. C., &amp; Mellor, D. T. (2018).
    The preregistration revolution. <i>Proceedings of the National Academy of
    Sciences, 115</i>(11), 2600–2606. <Doi d="10.1073/pnas.1708274114" />
  </>,
  <>
    Weissgerber, T. L., Milic, N. M., Winham, S. J., &amp; Garovic, V. D.
    (2015). Beyond bar and line graphs: Time for a new data presentation
    paradigm. <i>PLOS Biology, 13</i>(4), e1002128.{" "}
    <Doi d="10.1371/journal.pbio.1002128" />
  </>,
  <>
    Rougier, N. P., Droettboom, M., &amp; Bourne, P. E. (2014). Ten simple rules
    for better figures. <i>PLOS Computational Biology, 10</i>(9), e1003833.{" "}
    <Doi d="10.1371/journal.pcbi.1003833" />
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
    Walters, W. H., &amp; Wilder, E. I. (2023). Fabrication and errors in the
    bibliographic citations generated by ChatGPT. <i>Scientific Reports,
    13</i>, 14045. <Doi d="10.1038/s41598-023-41032-5" />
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
    Committee on Publication Ethics. (2023).{" "}
    <i>Position statement: Authorship and AI tools.</i>{" "}
    <Ext href="https://publicationethics.org">https://publicationethics.org</Ext>{" "}
    (No DOI assigned. Use the current version.)
  </>,
  <>
    Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., &amp; Zou, J. (2023). GPT
    detectors are biased against non-native English writers.{" "}
    <i>Patterns, 4</i>(7), 100779. <Doi d="10.1016/j.patter.2023.100779" />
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
                Academic Writing and Publishing
              </span>
            </nav>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Academic Writing
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Publishing
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-06">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Clock size={14} aria-hidden="true" />
                14 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              How to Structure a Q1 Journal Paper That Passes Initial Desk
              Review Without Delays
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-blue-100/90 sm:text-lg sm:leading-8">
              Desk review is the first gate a manuscript passes. What editors
              check, how they read, the order to build a paper in, and a
              scorecard to run before you submit.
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
                    Academic Writing and Publishing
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
            {/* Introduction */}
            <p className={P}>
              Desk review is the first gate a manuscript passes. Before any
              reviewers are engaged, the editor or editorial assistant, working
              from a checklist, evaluates whether the manuscript is within
              scope, whether the contribution will interest readers, whether
              the manuscript is complete and correctly formatted, and whether
              the submission raises any concerns. This step may result in a
              rapid rejection, usually accompanied by a curt and generic
              statement. Where the manuscript appears to have been poorly
              prepared, it may instead be returned for formatting and other
              technical fixes, which can cause considerable delay and frustrate
              an otherwise sound piece of science.
            </p>

            <p className={`${P} mt-4`}>
              The structure I refer to here is a broad one. It covers the order
              in which a paper is constructed, the role each part plays when an
              editor first sees it, and what needs to be included in the
              package you send. My intended audience is those writing in a
              second language, or from outside the usual centres of publishing,
              where conventions are unfamiliar and language friction adds cost
              at several points in the publishing process <Cite n={1} />.
              What I say is not specific to one country or discipline.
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
              <p className="mt-3 text-[15px] leading-[1.85] text-slate-700">
                Desk review checks four things:{" "}
                <strong>fit</strong>, <strong>contribution</strong>,{" "}
                <strong>completeness</strong>, and <strong>integrity</strong>.
                Build the paper in this order: claim, figures, results,
                methods, discussion, introduction, abstract and title, cover
                letter. Give every level of the paper the same shape: context,
                content, conclusion <Cite n={2} />. The abstract and cover
                letter must state the claim and the novelty with specifics,
                not praise. Submit the complete package: reporting checklist,
                statements, data and code, and AI declaration. Run the
                readiness scorecard in Table 3 before you submit.
              </p>
            </section>

            {/* 01 */}
            <NumberedHeading id="desk-review" num="01">
              What desk review actually checks
            </NumberedHeading>

            <InShort>
              editors are asking whether to spend reviewers&apos; time on your
              paper, and four questions decide it.
            </InShort>

            <p className={`${P} mt-5`}>
              The first is fit: does this paper belong in this journal? The
              second is contribution: does the paper provide a clear,
              potentially significant step forward? The third is completeness:
              has everything the editor needs to start the review process been
              supplied? The fourth is integrity: is there an issue with the
              text, figures, authors, author list, or declarations that
              warrants an investigation? Table 1 turns these considerations
              into seven frequent causes of desk rejection. Our longer guide to{" "}
              <Int href="/blog/paper-rejection-reasons">
                common reasons manuscripts get rejected
              </Int>{" "}
              goes deeper on the methodological and presentation problems
              behind them.
            </p>

            <p className={`${P} mt-4`}>
              A caution about evidence. Few journals routinely report their
              rejection reasons in a standard format, so Table 1 represents
              practice and editor comments, not recorded frequencies. Think of
              it as a tool, and let your target journal&apos;s guidelines
              supersede it.
            </p>

            <DataTable
              caption="Table 1. Common reasons for desk rejection and how to prevent them"
              headers={[
                "Reason",
                "What the editor sees",
                "How to fix it before submitting",
              ]}
              rows={rejectionRows}
              minWidth={720}
            />

            <p className={P}>
              The first row is the most avoidable. If you are still choosing
              where to send the paper, our workflow for{" "}
              <Int href="/blog/fast-review-q1-q2-journals">
                finding fast-review Q1/Q2 journals
              </Int>{" "}
              shows how to shortlist and verify journals by scope, quartile, and
              real review times before you commit to one.
            </p>

            {/* 02 */}
            <NumberedHeading id="first-reader" num="02">
              Think like the first reader
            </NumberedHeading>

            <InShort>
              editors read in layers, so the things they see first must carry
              the whole argument.
            </InShort>

            <p className={`${P} mt-5`}>
              At this stage a manuscript is rarely read from the first word to
              the last. Typically the editor does a layered read: the title,
              the abstract, and the cover letter; the figures and tables; the
              end of the introduction; a skim of the methods and the
              declarations; then the conclusions. Figure 1 illustrates the
              sequence and the silent editor question at each step. The
              reading pattern is not gathered from data. It is an illustration
              of how an editor might triage.
            </p>

            <Figure
              src="/blogs/fig81.png"
              alt="An illustrative editorial reading path from title and abstract through figures, introduction end, methods and declarations to conclusions, with the editor's question at each step"
              width={1324}
              height={1151}
              maxW="max-w-2xl"
              caption="Figure 1. An illustrative editorial reading path, with the question the reader is likely asking at each step."
            />

            <p className={P}>
              The consequence is practical. Your title, abstract, figures, and
              the last paragraph of the introduction should be enough, on their
              own, to convey the claim, the gap, and the evidence. A simple
              check is the <strong>five-minute test</strong>. Give a colleague
              only those four things and ask them to state, in their own words,
              what you claim, what gap it fills, and what evidence supports it.
              If they cannot, the structure needs more work before the paper is
              submitted.
            </p>

            {/* 03 */}
            <NumberedHeading id="structure" num="03">
              A structure that carries the argument
            </NumberedHeading>

            <InShort>
              one central contribution, with every section and paragraph
              following context, content, conclusion.
            </InShort>

            <p className={`${P} mt-5`}>
              A well-structured paper is organised around a single
              contribution. Mensh and Kording describe this clearly: the paper,
              each section, and each paragraph should open with context,
              deliver content, and close with a conclusion that connects back
              to the central message <Cite n={2} />. Figure 2 illustrates this
              shape. The introduction funnels from a wide context to a gap; the
              methods and results present the evidence for the contribution;
              and the discussion widens again to the implications of the
              contribution.
            </p>

            <Figure
              src="/blogs/fig82.png"
              alt="The hourglass structure of a research paper, narrowing from context to gap, delivering evidence, then widening to meaning"
              width={1228}
              height={1025}
              maxW="max-w-2xl"
              caption="Figure 2. The hourglass structure of a research paper: narrow from context to gap, deliver the evidence, then widen to meaning."
            />

            <p className={P}>
              Before you write anything, articulate your contribution in a
              single sentence: we establish X by doing Y, which is important
              because Z. If you cannot articulate this, the paper is not ready,
              and neither is the editor.
            </p>

            <SubHeading>Build the paper in the right order</SubHeading>

            <p className={`${P} mt-4`}>
              The order of writing is different from the order of reading.
              Whitesides recommends an outline that starts from the data and
              so expresses the argument of the paper in the shortest possible
              form <Cite n={3} />, which is reflected in Figure 3. Finalize
              the claim and outline, arrange the figures and tables, and then
              write the results, methods, and discussion. Leave the
              introduction, the abstract, and the title until last. These are
              the parts of the paper an editor looks at first, and therefore
              the easiest to do badly if written too early.
            </p>

            <Figure
              src="/blogs/fig83.png"
              alt="A writing order that reverses the reading order: claim, figures, results, methods, discussion, introduction, abstract and title, cover letter"
              width={1156}
              height={686}
              maxW="max-w-2xl"
              caption="Figure 3. A writing order that reverses the reading order."
            />

            {/* 04 */}
            <NumberedHeading id="sections" num="04">
              Section by section
            </NumberedHeading>

            <InShort>
              each section has one job, and each has a typical desk-review red
              flag.
            </InShort>

            <SubHeading>Title</SubHeading>

            <p className={`${P} mt-4`}>
              A good title names the topic and, where possible, the finding.
              Avoid vague openings such as &ldquo;A study of&rdquo; and avoid
              superlatives you cannot support. Use the terms a reader in your
              field would type into a search box, and stay within the
              journal&apos;s length limit.
            </p>

            <SubHeading>Abstract</SubHeading>

            <p className={`${P} mt-4`}>
              The abstract is the most-read part of the paper, and it is where
              over-claiming does the most damage. Aim for one sentence of
              context, one on the gap in knowledge, one on your approach, then
              your results with numbers and uncertainty, and one on the
              implication. Studies of randomized trials show that spin, which
              emphasizes benefit despite a non-significant primary outcome, is
              common in trial reports and can influence how results are
              interpreted <Cite n={4} />. State the results you have, not those
              you wished for.
            </p>

            <p className={`${P} mt-4`}>
              The two abstracts below use placeholders so the structure is
              visible. The first leaves the editor with nothing to evaluate.
              The second does not.
            </p>

            <div className="my-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-red-200 bg-red-50/60 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-red-800">
                  Weak
                </p>
                <p className="mt-2 text-[14px] leading-[1.8] text-slate-700">
                  {WEAK_ABSTRACT}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-800">
                  Strong
                </p>
                <p className="mt-2 text-[14px] leading-[1.8] text-slate-700">
                  {STRONG_ABSTRACT}
                </p>
              </div>
            </div>

            <SubHeading>Introduction</SubHeading>

            <p className={`${P} mt-4`}>
              Three or four paragraphs usually suffice. Start with the broad
              context, say what is known by naming recent, relevant studies,
              point to the specific gap, and close with your aim and
              contribution in plain words. Editors read that last paragraph
              closely, so make it explicit: here we do this, and find this.
              Do not claim to be first unless you can describe the search
              behind the claim. If a longer literature review has to go
              anywhere, put it in a later section or in supplementary
              material.
            </p>

            <SubHeading>Methods</SubHeading>

            <p className={`${P} mt-4`}>
              Methods are generally not read line by line at desk review. They
              are checked for completeness and ethics. Use the reporting
              guideline appropriate for your design and submit its checklist:
              CONSORT for randomised trials <Cite n={5} />, PRISMA for
              systematic reviews <Cite n={6} />, STROBE for observational
              studies <Cite n={7} />, and ARRIVE for animal research{" "}
              <Cite n={8} />. State the name of the ethics committee that
              approved the study, the approval number, and the consent
              process.
            </p>

            <p className={`${P} mt-4`}>
              Describe the statistical plan, and present effect sizes with
              uncertainty rather than concluding from a single threshold, as
              the American Statistical Association has urged <Cite n={9} />.
              Indicate which analyses were pre-planned and which were
              exploratory where relevant. Preregistration makes such
              statements credible <Cite n={10} />.
            </p>

            <SubHeading>Results</SubHeading>

            <p className={`${P} mt-4`}>
              State the key point first. Argue from the data, and restrict each
              main point to one figure. For continuous variables, bar charts of
              means obscure distributions, and where the sample size allows,
              plotting individual data points is generally more revealing{" "}
              <Cite n={11} />. A figure should be intelligible without
              reference to its text. Choose clear, readable fonts, label axes
              fully, use colour schemes accessible to people with colour-vision
              deficiency, and explain in the caption what the viewer should
              focus on <Cite n={12} />. For the file-level details of
              journal figures and templates, see our{" "}
              <Int href="/blog/formatting-guide">
                formatting guide for Elsevier and IEEE manuscripts
              </Int>
              .
            </p>

            <p className={`${P} mt-4`}>
              Treat code and data as part of the manuscript, not an addition to
              it. A data availability statement with a repository identifier,
              tagged code, and recorded software versions lets an editor judge
              whether the results can be reproduced <Cite n={13} />. The FAIR
              principles set out what a reusable deposit should contain{" "}
              <Cite n={14} />. If data cannot be deposited, give the reason and
              describe how access can be requested.
            </p>

            <SubHeading>Discussion and conclusion</SubHeading>

            <p className={`${P} mt-4`}>
              Begin by answering the question the paper posed, in one or two
              sentences. Then compare the findings with other papers, state the
              limitations, and indicate the implications. Be explicit about the
              limitations: sample, measurement, setting, or research design.
              The specific is preferable to the general, and &ldquo;more
              research is needed&rdquo; reads like filler. Do not bring new
              findings into the conclusion. Stay within what the data justify.
            </p>

            <SubHeading>References</SubHeading>

            <p className={`${P} mt-4`}>
              Draw on relevant, recent, and original studies, and check them
              against the source. Language models can output plausible but
              non-existent references. One study of a well-known chatbot found
              fabricated and incorrect citations in a substantial percentage of
              its responses, with the proportion varying across model versions{" "}
              <Cite n={15} />. A single fabricated entry in the bibliography
              will make an editor doubt the entire article. Use a reference
              manager, import references from the source or the publisher&apos;s
              site, and read them. Formatting pitfalls in reference lists are
              covered in our guide to{" "}
              <Int href="/blog/q1-q2-manuscript-formatting-avoid-rejection">
                Q1/Q2 manuscript formatting and avoiding rejection
              </Int>
              .
            </p>

            {/* 05 */}
            <NumberedHeading id="cover-letter" num="05">
              The cover letter
            </NumberedHeading>

            <InShort>
              a short, specific letter that tells the editor why this paper
              belongs in this journal.
            </InShort>

            <p className={`${P} mt-5`}>
              The cover letter is read early and often decides whether the
              editor reads further. Keep it to one page. State the
              contribution, argue why it suits the readership of the journal,
              mention the closest work to your own in the journal and how yours
              differs from it, and affirm the required declarations. If you
              have a related manuscript or preprint, disclose it. Do not waste
              space flattering the journal. It contributes nothing.
            </p>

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

            {/* 06 */}
            <NumberedHeading id="package" num="06">
              The submission package
            </NumberedHeading>

            <InShort>
              an incomplete package slows desk review even when the paper is
              strong.
            </InShort>

            <p className={`${P} mt-5`}>
              Table 2 lists the items editors and editorial offices most
              commonly look for. Prepare them before you open the submission
              system, because assembling them against a form&apos;s time-out is
              how errors arrive.
            </p>

            <DataTable
              caption="Table 2. Items to prepare before submission"
              headers={["Item", "Why editors check it", "What to prepare"]}
              rows={packageRows}
              minWidth={680}
            />

            <p className={P}>
              Two points deserve emphasis. On AI use, publisher policies agree
              that AI tools cannot be authors and that use should be disclosed,
              although the specifics of terminology and location differ{" "}
              <Cite n={16} />, <Cite n={18} />. Keep a dated file of what you
              used, and for what purpose. Remember also that automated
              AI-text detectors are not arbiters of the issue, and they have
              proven risky in their tendency to flag the writing of authors for
              whom English is not a first language <Cite n={19} />. Keeping a
              precise process record is a better safeguard than relying on a
              detector score.
            </p>

            <p className={`${P} mt-4`}>
              Journals usually scan submitted manuscripts for text plagiarism
              and suspicious image duplication. Quote and reference previously
              published work, including your own, and keep original files of
              images. A major audit of biomedical publications identified image
              duplications in a small yet non-negligible fraction of articles{" "}
              <Cite n={20} />. If a journal asks for suggested reviewers,
              propose suitable, independent academics with institutional email
              addresses. Many journals report experiences with authors
              creating fake reviewers to provide favourable reviews of their
              own papers, and editors verify reviewer suggestions cautiously{" "}
              <Cite n={21} />.
            </p>

            {/* 07 */}
            <NumberedHeading id="scorecard" num="07">
              Desk-review readiness scorecard
            </NumberedHeading>

            <InShort>
              if you can tick every box, the paper is structured to be read,
              not just submitted.
            </InShort>

            <ScoreTable />

            {/* 08 */}
            <NumberedHeading id="limits" num="08">
              What this guide cannot settle
            </NumberedHeading>

            <p className={`${P} mt-5`}>
              This guide cannot foresee the decision of any single editor, and
              editorial decisions require judgement on novelty and importance
              that no checklist can address. Each field also differs. A
              mathematics journal, a clinical journal, and a computer science
              venue each treat structure in their own way and publish their own
              rules, which have to be followed. Policies on AI use, data
              sharing, and reporting have been revised many times in the past
              few years, so check which version applies on the day of
              submission and keep a copy.
            </p>

            <p className={`${P} mt-4`}>
              What your work can do is prevent avoidable reasons for delay.
              Consider desk review a first reading, not a judgment of your
              science. Design that reading so that, in the first minutes, the
              claim, the evidence, and the care with which the work was
              performed are clearly evident.
            </p>

            {/* FAQ */}
            <NumberedHeading id="faq" num="09">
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
                Structure is one part of a strong submission. Continue with the
                rest of the Knowledge Library for formatting, journal
                selection, and manuscript preparation.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog/paper-rejection-reasons"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Read why manuscripts get rejected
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
                  Cover letter template
                </p>

                <p className="mt-2 text-[13px] leading-[1.8] text-slate-600">
                  The template used in this guide. Replace each placeholder
                  with specifics for your paper and journal.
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
              <li><Link href={SLUG} className="transition hover:text-white">Structure a Q1 Paper to Pass Desk Review</Link></li>
              <li><Link href="/blog/paper-rejection-reasons" className="transition hover:text-white">Why Manuscripts Get Rejected</Link></li>
              <li><Link href="/blog/formatting-guide" className="transition hover:text-white">Formatting Guide for Elsevier &amp; IEEE</Link></li>
              <li><Link href="/blog/q1-q2-manuscript-formatting-avoid-rejection" className="transition hover:text-white">Q1/Q2 Formatting Pitfalls</Link></li>
              <li><Link href="/blog/fast-review-q1-q2-journals" className="transition hover:text-white">Fast-Review Q1/Q2 Journals</Link></li>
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