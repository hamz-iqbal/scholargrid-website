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
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* SEO: metadata, FAQs and structured data                             */
/* ------------------------------------------------------------------ */

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://scholargrid.org"
).replace(/\/$/, "");

const SLUG = "/blog/choosing-between-open-access-and-subscription-models";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const SEO_TITLE =
  "Open Access vs Subscription Journals: How to Choose the Right Publishing Model";
const TITLE =
  "Choosing Between Open Access and Subscription Models in Top Academic Journals";
const DESCRIPTION =
  "A balanced, evidence-based guide to open access and subscription publishing models, covering APCs, licensing, peer review, and how researchers can choose wisely.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: DESCRIPTION,
  keywords: [
    "Open access vs subscription journals",
    "open access publishing",
    "subscription-based journals",
    "article processing charges",
    "gold open access",
    "green open access",
    "academic journal publishing models",
    "journal publication costs",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "ScholarGrid",
    title: `${TITLE} | ScholarGrid`,
    description: DESCRIPTION,
    publishedTime: "2026-12-21T00:00:00Z",
    modifiedTime: "2026-12-21T00:00:00Z",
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
    q: "Is open access publishing the same thing as predatory publishing?",
    a: "No. Open access describes a distribution model; predatory publishing describes a failure of editorial standards that can, in principle, occur under any model. Legitimate open access journals are typically indexed in DOAJ, belong to OASPA, and follow COPE’s ethics guidance, whereas predatory journals are marked by near-absent peer review and opaque fees rather than by being open access per se (DOAJ, 2025; Shen & Björk, 2015).",
  },
  {
    q: "Do authors keep copyright when they publish open access?",
    a: "Usually, though the licence matters. Most gold open access journals have authors retain copyright and grant a Creative Commons licence, commonly CC BY, allowing reuse with attribution (Creative Commons, n.d.). Subscription journals typically require a copyright transfer instead, with green self-archiving rights granted separately and subject to embargo conditions (Elsevier, n.d.).",
  },
  {
    q: "What happens if a researcher cannot afford an article processing charge?",
    a: "Several routes exist. Elsevier and Wiley both offer automatic APC waivers or discounts through Research4Life for authors affiliated with eligible countries, and some publishers now use geographic pricing that adjusts the APC by country instead of a binary waiver (Elsevier, n.d.; Wiley, n.d.). Diamond open access and green self-archiving remain cost-free regardless of eligibility.",
  },
  {
    q: "Does publishing open access guarantee more citations?",
    a: "No. Evidence on the open access citation advantage is genuinely mixed, with some studies finding a measurable advantage, others finding none, and one large analysis finding the advantage has shrunk substantially over the past decade (Langham-Putrow et al., 2021; Maddi & Sapinho, 2022). Open access can broaden a paper’s readership, but it does not mechanically translate into more citations in every field.",
  },
  {
    q: "What is the practical difference between green and gold open access?",
    a: "Gold open access means the publisher hosts the final version openly from publication, usually funded by an author-facing APC. Green open access means the author deposits an earlier version, typically the accepted manuscript, in a repository at no cost, often only after a publisher-set embargo has elapsed (Taylor & Francis, n.d.; Elsevier, n.d.).",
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
      datePublished: "2026-12-21",
      dateModified: "2026-12-21",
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
          name: "Choosing Between Open Access and Subscription Models",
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
  { id: "introduction", title: "Introduction" },
  { id: "open-access", title: "Understanding open access" },
  { id: "subscription", title: "The subscription model" },
  { id: "oa-types", title: "Gold, green, hybrid, and diamond" },
  { id: "researcher-impact", title: "How the models affect researchers" },
  { id: "apcs", title: "APCs, waivers, and costs" },
  { id: "quality", title: "Quality, peer review, and reputation" },
  { id: "licensing", title: "Copyright, licensing, and rights" },
  { id: "agreements", title: "Transformative agreements" },
  { id: "choosing", title: "How to choose" },
  { id: "misconceptions", title: "Common misconceptions" },
  { id: "recommendations", title: "Practical recommendations" },
  { id: "conclusion", title: "Conclusion" },
  { id: "faq", title: "FAQs" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/fast-review-q1-q2-journals",
    title: "Finding Fast-Review Q1/Q2 Journals",
    text: "Shortlist, verify, and rank journals by quartile, real review times, and legitimacy.",
  },
  {
    href: "/blog/cover-letter-high-impact-q1-journals",
    title: "A Compelling Cover Letter for Q1 Journals",
    text: "What editors need, how to state your contribution, and what to declare.",
  },
  {
    href: "/blog/us-q1-journal-publishing-guide",
    title: "Publishing in US-Based Q1 Journals",
    text: "Reviewer expectations, reproducibility, and how to declare AI use.",
  },
  {
    href: "/blog/structure-q1-journal-paper-pass-desk-review",
    title: "Structure a Q1 Paper to Pass Desk Review",
    text: "What editors check first, and the order to build a paper in.",
  },
];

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

/* ------------------------------------------------------------------ */
/* References                                                          */
/* ------------------------------------------------------------------ */

const referenceList: React.ReactNode[] = [
<>{"Clark, A. D., Myers, T. C., Steury, T. D., Krzton, A., Yanes, J., Barber, A., Barry, J., Barua, S., Eaton, K., Gosavi, D., Nance, R., Pervaiz, Z., Ugochukwu, C., Hartman, P., & Stevison, L. S. (2024). Does it pay to pay? A comparison of the benefits of open-access publishing across various sub-fields in biology. PeerJ, 12, Article e16824. "}<Ext href={"https://doi.org/10.7717/peerj.16824"}>{"https://doi.org/10.7717/peerj.16824"}</Ext></>,
<>{"cOAlition S. (2024). About Plan S. "}<Ext href={"https://www.coalition-s.org/"}>{"https://www.coalition-s.org/"}</Ext></>,
<>{"Committee on Publication Ethics. (2017). Ethical guidelines for peer reviewers (Version 2.0). "}<Ext href={"https://doi.org/10.24318/cope.2019.1.9"}>{"https://doi.org/10.24318/cope.2019.1.9"}</Ext></>,
<>{"Creative Commons. (n.d.). Attribution 4.0 International (CC BY 4.0). Retrieved December 20, 2026, from "}<Ext href={"https://creativecommons.org/licenses/by/4.0/"}>{"https://creativecommons.org/licenses/by/4.0/"}</Ext></>,
<>{"Directory of Open Access Journals. (2025). About DOAJ. Retrieved December 20, 2026, from "}<Ext href={"https://doaj.org/about"}>{"https://doaj.org/about"}</Ext></>,
<>{"Dorta-González, P., González-Betancor, S. M., & Dorta-González, M. I. (2023). Open access, funding, and citation advantage: A comparative study by subject categories. The Journal of Academic Librarianship, 49(4), Article 102734. "}<Ext href={"https://doi.org/10.1016/j.acalib.2023.102734"}>{"https://doi.org/10.1016/j.acalib.2023.102734"}</Ext></>,
<>{"Elsevier. (2025). Open access options for authors. Retrieved December 20, 2026, from "}<Ext href={"https://www.elsevier.com/authors/open-access/choice"}>{"https://www.elsevier.com/authors/open-access/choice"}</Ext></>,
<>{"Elsevier. (n.d.). Sharing and hosting policy FAQs. Retrieved December 20, 2026, from "}<Ext href={"https://www.elsevier.com/about/policies/sharing/policy-faq"}>{"https://www.elsevier.com/about/policies/sharing/policy-faq"}</Ext></>,
<>{"Langham-Putrow, A., Bakker, C., & Riegelman, A. (2021). Is the open access citation advantage real? A systematic review of the citation of open access and subscription-based articles. PLOS ONE, 16(6), Article e0253129. "}<Ext href={"https://doi.org/10.1371/journal.pone.0253129"}>{"https://doi.org/10.1371/journal.pone.0253129"}</Ext></>,
<>{"Maddi, A., & Sapinho, D. (2022). Does open access really increase impact? A large-scale randomized analysis. In Proceedings of the 26th International Conference on Science and Technology Indicators (STI 2022). "}<Ext href={"https://arxiv.org/abs/2206.06874"}>{"https://arxiv.org/abs/2206.06874"}</Ext></>,
<>{"MDPI. (2023). Warning about a suspicious website denouncing MDPI journals. Retrieved December 20, 2026, from "}<Ext href={"https://www.mdpi.com/news/5482"}>{"https://www.mdpi.com/news/5482"}</Ext></>,
<>{"Open Access Scholarly Publishing Association. (n.d.). About OASPA. Retrieved December 20, 2026, from "}<Ext href={"https://www.oaspa.org/"}>{"https://www.oaspa.org/"}</Ext></>,
<>{"Oviedo-García, M. Á. (2021). Journal citation reports and the definition of a predatory journal: The case of the Multidisciplinary Digital Publishing Institute (MDPI). Research Evaluation, 30(3), 405–419. "}<Ext href={"https://doi.org/10.1093/reseval/rvab020"}>{"https://doi.org/10.1093/reseval/rvab020"}</Ext></>,
<>{"Retraction Watch. (2023, May 8). Article that assessed MDPI journals as \"predatory\" retracted and replaced. "}<Ext href={"https://retractionwatch.com/2023/05/08/article-that-assessed-mdpi-journals-as-predatory-retracted-and-replaced/"}>{"https://retractionwatch.com/2023/05/08/article-that-assessed-mdpi-journals-as-predatory-retracted-and-replaced/"}</Ext></>,
<>{"Shen, C., & Björk, B.-C. (2015). 'Predatory' open access: A longitudinal study of article volumes and market characteristics. BMC Medicine, 13, Article 230. "}<Ext href={"https://doi.org/10.1186/s12916-015-0469-2"}>{"https://doi.org/10.1186/s12916-015-0469-2"}</Ext></>,
<>{"SPARC. (n.d.). SPARC author addendum to publication agreement. Retrieved December 20, 2026, from "}<Ext href={"https://sparcopen.org/our-work/author-rights/sparc-author-addendum-text/"}>{"https://sparcopen.org/our-work/author-rights/sparc-author-addendum-text/"}</Ext></>,
<>{"Springer Nature. (2026, July 31). Fifth Open Access Report from Springer Nature shows transformative agreements remain a key driver of global OA transition [Press release]. "}<Ext href={"https://group.springernature.com/de/group/media/press-releases/fifth-open-access-report-shows-tas-remain-key-driver/53043534"}>{"https://group.springernature.com/de/group/media/press-releases/fifth-open-access-report-shows-tas-remain-key-driver/53043534"}</Ext></>,
<>{"Taylor & Francis. (n.d.). What are the gold and green open access publishing options? Author Services. Retrieved December 20, 2026, from "}<Ext href={"https://authorservices.taylorandfrancis.com/publishing-open-access/oa-green-gold/"}>{"https://authorservices.taylorandfrancis.com/publishing-open-access/oa-green-gold/"}</Ext></>,
<>{"Times Higher Education. (2025, January 15). Germany faces questions over publishing agreement with MDPI. "}<Ext href={"https://www.timeshighereducation.com/news/germany-faces-questions-over-publishing-agreement-mdpi"}>{"https://www.timeshighereducation.com/news/germany-faces-questions-over-publishing-agreement-mdpi"}</Ext></>,
<>{"UNESCO. (2021). UNESCO Recommendation on Open Science. "}<Ext href={"https://unesdoc.unesco.org/ark:/48223/pf0000379949"}>{"https://unesdoc.unesco.org/ark:/48223/pf0000379949"}</Ext></>,
<>{"Wiley. (n.d.). Geographical waivers and discounts. Author Services. Retrieved December 20, 2026, from "}<Ext href={"https://authors.wiley.com/author-resources/Journal-Authors/open-access/article-publication-charges/waivers-and-discounts.html"}>{"https://authors.wiley.com/author-resources/Journal-Authors/open-access/article-publication-charges/waivers-and-discounts.html"}</Ext></>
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
                Open Access
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-21">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Clock size={14} aria-hidden="true" />
                23 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              Choosing Between Open Access and Subscription Models in Top
              Academic Journals
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-blue-100/90 sm:text-lg sm:leading-8">
              A balanced guide to publishing models, costs, licensing, and
              dissemination for researchers, drawing on genuine publisher and
              funder policies.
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
                    Academic Publishing and Scholarly Communication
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
            <NumberedHeading id="introduction" num="01">{"Introduction"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"A researcher who has just had a manuscript accepted faces a question that has nothing to do with the quality of the work itself: where, and under what terms, should it be made available to the world? For most of the twentieth century this question had a fairly uniform answer, since scholarly output moved through subscription journals and access was mediated by university libraries and their budgets. That arrangement no longer holds a monopoly. Open access publishing has grown from a niche movement advocated by a handful of librarians and scientists into a parallel system that accounts for a substantial share of the research literature, and in many fields is approaching majority status."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The shift has not simplified matters for authors, who must now weigh article processing charges against subscription paywalls, immediate dissemination against established prestige, and funder mandates against institutional budgets. International bodies have tried to bring some order to the debate: the UNESCO Recommendation on Open Science, adopted by 193 member states in November 2021, set out a shared definition and a set of values intended to guide this transition at a global scale ("}<Ext href="https://unesdoc.unesco.org/ark:/48223/pf0000379949">{"UNESCO, 2021"}</Ext>{"). Even so, the practical decision of where to submit a given paper still depends heavily on discipline, career stage, funding source, and the policies of individual publishers."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"This article describes both publishing models on their own terms, without treating either as the obvious winner. It covers gold, green, hybrid, and diamond open access, the costs and waivers tied to article processing charges, the licensing implications of each route, and the institutional agreements reshaping how large publishers operate, drawing on genuine policies from Elsevier, Springer Nature, Wiley, Taylor & Francis, and MDPI."}</p>

            <NumberedHeading id="open-access" num="02">{"Understanding Open Access Publishing"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Open access, in its narrowest and most widely accepted sense, means that the full text of a published article is available online at no cost to the reader, without a registration requirement and without an embargo period before that access begins ("}<Ext href="https://doaj.org/about">{"Directory of Open Access Journals [DOAJ], 2025"}</Ext>{"). DOAJ, which has become the de facto gatekeeper for legitimate open access titles, requires that journals seeking inclusion display an explicit open access statement, make their editorial board and scope easily findable, and avoid blanket “all rights reserved” notices on content meant to be freely reusable ("}<Ext href="https://doaj.org/about">{"DOAJ, 2025"}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"What open access does not mean, despite a common assumption, is that publishing is free of cost altogether. Someone still pays for peer review administration, copyediting, typesetting, and the infrastructure that keeps an article discoverable decades later. Open access simply relocates that cost away from the individual reader. In the gold route the charge typically falls on the author, their institution, or their funder; in other variants the cost is absorbed by a library consortium, a scholarly society, or a public funder, and no author ever sees an invoice."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The movement traces back to early declarations such as the "}<Ext href="https://www.budapestopenaccessinitiative.org">{"Budapest Open Access Initiative"}</Ext>{" of 2002, which argued that the internet had made it possible to distribute peer-reviewed literature at near-zero marginal cost. That argument has since been absorbed into formal funder policy, a shift reflected in the UNESCO Recommendation’s description of open science as a means of reducing “the existing inequalities” in access to knowledge between wealthier and poorer research systems ("}<Ext href="https://unesdoc.unesco.org/ark:/48223/pf0000379949">{"UNESCO, 2021"}</Ext>{")."}</p>

            <NumberedHeading id="subscription" num="03">{"Understanding the Subscription-Based Publishing Model"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Subscription publishing predates open access by centuries and still accounts for a large share of the world’s peer-reviewed output. A journal’s running costs are financed through payments made by readers, usually as institutional licences negotiated between publishers and university or consortium libraries, supplemented by individual subscriptions and pay-per-view purchases. The author typically pays nothing to submit or publish, but in exchange the final article sits behind a paywall that only subscribers, or those affiliated with a subscribing institution, can read in full."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"This arrangement has practical advantages that open access advocacy sometimes understates. Because revenue comes from a relatively stable base of institutional subscribers rather than individual authors at the point of publication, subscription journals are not under the same pressure to maximise article volume, and the model creates no direct financial incentive to accept weak submissions. It also means researchers without grant funding or institutional open access accounts are not excluded from a given journal purely on cost grounds, provided they accept that the work will not be freely readable by the public."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The model’s central weakness is equally well established. A reader outside a subscribing institution, whether a clinician in a resource-constrained hospital, an independent researcher, or a member of the public who funded the research through taxes, typically cannot read the published version without paying a fee that can run into tens of dollars per article. Many subscription publishers have responded by permitting a parallel route to openness for individual articles, known as green open access, discussed next."}</p>

            <NumberedHeading id="oa-types" num="04">{"Gold, Green, Hybrid, and Diamond Open Access: Key Differences"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The terminology used to describe open access variants can be confusing because the labels refer to different things: some describe where an article lives, others describe who pays, and others describe the type of journal involved altogether."}</p>

            <SubHeading>{"Gold Open Access"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Gold open access refers to immediate, publisher-hosted open access to the final version of record, in a journal that is fully open access. The reader incurs no cost, but the publisher typically recovers costs through an article processing charge paid by the author, institution, or funder ("}<Ext href="https://authorservices.taylorandfrancis.com/publishing-open-access/oa-green-gold/">{"Taylor & Francis, n.d."}</Ext>{"). A gold open access journal carries no parallel subscription edition; every article is openly available from publication."}</p>

            <SubHeading>{"Green Open Access"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Green open access, also called self-archiving, involves depositing a version of a manuscript, usually the author’s accepted version rather than the publisher’s typeset version, in an institutional or subject repository. This route carries no article processing charge, but it is frequently subject to a publisher-set embargo during which the deposited copy cannot be made public ("}<Ext href="https://www.elsevier.com/about/policies/sharing/policy-faq">{"Elsevier, n.d."}</Ext>{"). Elsevier, for instance, allows green open access across its subscription journals, with embargo periods that vary by title, commonly running from several months to a year or more ("}<Ext href="https://www.elsevier.com/about/policies/sharing/policy-faq">{"Elsevier, n.d."}</Ext>{")."}</p>

            <SubHeading>{"Hybrid Open Access"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Hybrid journals are subscription titles that let authors pay an APC, article by article, to make a single piece openly available while the rest of the issue stays behind the paywall. Wiley, Taylor & Francis, and Elsevier all operate large hybrid portfolios alongside their fully open access titles, and hybrid APCs frequently differ from those charged in a publisher’s fully open access journals ("}<Ext href="https://authors.wiley.com/author-resources/Journal-Authors/open-access/article-publication-charges/waivers-and-discounts.html">{"Wiley, n.d."}</Ext>{"). Hybrid open access has drawn sustained criticism from funders and librarians, who argue it lets publishers collect both subscription and APC revenue for overlapping content, a practice sometimes called double-dipping."}</p>

            <SubHeading>{"Diamond Open Access"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Diamond, or platinum, open access describes journals that are free to read and free to publish in, with costs covered by a university, learned society, library consortium, or public grant rather than by individual authors. DOAJ actively promotes diamond titles as a fairer alternative to APC-funded models, noting that initiatives such as the VU Open Access Innovation Fund exist specifically to support them ("}<Ext href="https://doaj.org/about">{"DOAJ, 2025"}</Ext>{"). cOAlition S went further in October 2023, proposing a model that reimagines scholarly publishing with no author-facing fees at all, treating diamond open access as a long-term structural goal rather than a niche option ("}<Ext href="https://www.coalition-s.org/">{"cOAlition S, 2024"}</Ext>{")."}</p>

            <NumberedHeading id="researcher-impact" num="05">{"How Open Access and Subscription Models Affect Researchers"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The practical effects of choosing one model over another fall unevenly across a researcher’s career and circumstances. A well-funded investigator at a university with a transformative agreement may experience open access as essentially free and friction-free, since the APC is covered automatically, while an early-career researcher without grant funding can face a genuine financial barrier that a subscription submission would not create."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"On the dissemination side, the evidence is less clear-cut than open access advocacy sometimes suggests. A meta-analysis covering 134 separate studies on the so-called open access citation advantage found a genuinely mixed picture: 64 studies found a general advantage, 32 found it only within certain subsets of their data, and 37 found none at all ("}<Ext href="https://doi.org/10.1371/journal.pone.0253129">{"Langham-Putrow et al., 2021"}</Ext>{"). A separate large-scale study using a constructed control group found that the citation advantage for hybrid open access articles fell sharply over time, from roughly seventy percent in 2016 to around nine percent by 2020, a decline the authors tentatively linked to the growing availability of unauthorised access routes ("}<Ext href="https://arxiv.org/abs/2206.06874">{"Maddi & Sapinho, 2022"}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Other studies complicate the picture further rather than resolving it. Research covering more than 146,000 articles across 152 hybrid biology journals found paying for open access was associated with a measurable citation advantage over closed access articles in the same titles, even after accounting for author count, journal quartile, and year ("}<Ext href="https://doi.org/10.7717/peerj.16824">{"Clark et al., 2024"}</Ext>{"). A separate analysis across forty Scopus subject categories found that the relationship between open access status, funding, and citation outcomes varies considerably by discipline, so a blanket claim about visibility rarely holds across every field ("}<Ext href="https://doi.org/10.1016/j.acalib.2023.102734">{"Dorta-González et al., 2023"}</Ext>{"). The sensible conclusion is that open access can improve the odds of being read and cited, particularly outside one’s specialist community, but it is not a guaranteed multiplier, and the work’s underlying quality still does most of the work in determining impact."}</p>

            <NumberedHeading id="apcs" num="06">{"Article Processing Charges (APCs): Costs, Waivers, and Financial Considerations"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Article processing charges vary enormously by publisher, journal prestige, and whether the title is fully open access or hybrid. Elsevier’s fully open access journals range from roughly 150 to 6,000 US dollars depending on the title, with the exact figure published on each journal’s homepage ("}<Ext href="https://www.elsevier.com/about/policies/sharing/policy-faq">{"Elsevier, n.d."}</Ext>{"), while individual journals such as Archivos de Bronconeumología list a flat APC of 3,000 euros for all article types ("}<Ext href="https://www.elsevier.com/about/policies/sharing/policy-faq">{"Elsevier, n.d."}</Ext>{"). MDPI’s portfolio of more than 400 journals carries APCs ranging from 500 to 2,900 Swiss francs, averaging close to 1,500 francs, or around 1,670 US dollars. These figures are illustrative rather than fixed, since publishers revise APCs periodically, and the only reliable way to confirm a current charge is to check the specific journal’s own open access page or a pricing tool such as Taylor & Francis’s open access cost finder ("}<Ext href="https://authorservices.taylorandfrancis.com/publishing-open-access/oa-green-gold/">{"Taylor & Francis, n.d."}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Waivers and discounts exist precisely because flat APCs would otherwise exclude large parts of the global research community. Elsevier automatically applies a full waiver or a fifty percent discount to corresponding authors whose institutions fall within the "}<Ext href="https://www.research4life.org">{"Research4Life"}</Ext>{" eligibility list for its fully open access titles, though this does not extend to hybrid journals, where authors can instead publish at no cost under the subscription model and rely on green sharing ("}<Ext href="https://www.elsevier.com/about/policies/sharing/policy-faq">{"Elsevier, n.d."}</Ext>{"). Since 2024 Elsevier has also piloted a Geographical Pricing for Open Access scheme across a subset of fully open access journals, adjusting APCs by country rather than a binary waived-or-full-price structure ("}<Ext href="https://www.elsevier.com/about/policies/sharing/policy-faq">{"Elsevier, n.d."}</Ext>{"). Wiley operates a comparable system through "}{"Research4Life"}{", offering automatic waivers to corresponding authors from eligible countries publishing in fully open access journals, and fifty percent discounts to a second tier of eligible locations, while explicitly excluding hybrid open access from these waivers ("}<Ext href="https://authors.wiley.com/author-resources/Journal-Authors/open-access/article-publication-charges/waivers-and-discounts.html">{"Wiley, n.d."}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Diamond open access sidesteps the APC question altogether, and green open access avoids it by definition, since no publication fee attaches to self-archiving. For researchers without institutional support, these routes, together with waiver programmes, mean that a complete lack of funding does not automatically rule out open access as an option, though it does narrow the realistic set of journals considerably."}</p>

            <NumberedHeading id="quality" num="07">{"Publication Quality, Peer Review, and Journal Reputation"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Publishing model and editorial quality are logically independent variables, even though they are frequently conflated in informal discussion. A subscription journal can run a perfunctory review process, and a fully open access journal can run a rigorous one, or the reverse. The Committee on Publication Ethics (COPE), a charity established in 1997 by a group of medical journal editors, exists precisely because peer review quality is a cross-cutting concern that affects publishers of every business model, and its ethical guidelines for peer reviewers are now used by journals regardless of their access policy ("}<Ext href="https://doi.org/10.24318/cope.2019.1.9">{"Committee on Publication Ethics, 2017"}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Where the access model does matter is the specific vulnerability it creates. Because gold open access ties revenue directly to the number of articles accepted, it creates an incentive a pure subscription model lacks: to publish more rather than fewer articles. This sits at the centre of the long-running dispute over whether MDPI, one of the largest open access publishers by volume, is a legitimate scholarly publisher or a borderline predatory one. A 2021 study in Research Evaluation examined fifty-three MDPI journals indexed in Journal Citation Reports and concluded that practices including very high self-citation rates and short review turnarounds resembled patterns associated with predatory publishing ("}<Ext href="https://doi.org/10.1093/reseval/rvab020">{"Oviedo-García, 2021"}</Ext>{"). The article itself became part of the controversy it described: it was retracted and replaced with a revised, softer version after MDPI and others raised concerns about its data and methodology ("}<Ext href="https://retractionwatch.com/2023/05/08/article-that-assessed-mdpi-journals-as-predatory-retracted-and-replaced/">{"Retraction Watch, 2023"}</Ext>{"). The debate has not gone away; when Germany’s library consortia signed a national discount agreement with MDPI in 2024, researchers who track publication integrity criticised the deal, citing what they described as evidence of peer-review mills and coordinated citation practices in some MDPI journals ("}<Ext href="https://www.timeshighereducation.com/news/germany-faces-questions-over-publishing-agreement-mdpi">{"Times Higher Education, 2025"}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"None of this means open access journals are collectively less trustworthy than subscription ones. It means the label “open access” carries no information on its own about editorial rigour, and the scepticism researchers apply to an unfamiliar subscription journal should apply equally to an unfamiliar open access one. Useful screening questions include whether a journal is indexed in DOAJ, whether its publisher belongs to OASPA, whether editorial board members are named and contactable, and whether the review timeline looks plausible for the discipline ("}<Ext href="https://www.oaspa.org/">{"OASPA, n.d."}</Ext>{"; "}<Ext href="https://doaj.org/about">{"DOAJ, 2025"}</Ext>{"). Earlier empirical work on predatory open access, based on a 2010–2014 sample, found affected journals charged noticeably lower average APCs than legitimate gold titles and published within two to three months of submission, a speed that, combined with weak review, should itself raise a flag ("}<Ext href="https://doi.org/10.1186/s12916-015-0469-2">{"Shen & Björk, 2015"}</Ext>{")."}{" Our workflow for "}<Int href="/blog/fast-review-q1-q2-journals">{"finding fast-review Q1/Q2 journals"}</Int>{" shows how to verify quartile, real review times, and legitimacy in practice."}</p>

            <NumberedHeading id="licensing" num="08">{"Copyright, Licensing, and Author Rights"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Licensing terms, not the word “open access” itself, determine what a reader is legally allowed to do with a published article. The most permissive common option is Creative Commons Attribution, or CC BY, which allows anyone to share and adapt the material for any purpose, including commercial use, provided they credit the original author ("}<Ext href="https://creativecommons.org/licenses/by/4.0/">{"Creative Commons, n.d."}</Ext>{"). A more restrictive variant, CC BY-NC, adds a non-commercial condition, while CC BY-NC-ND further prohibits derivative works. Funders aligned with Plan S generally require CC BY as a condition of compliance, reasoning that a non-commercial restriction can itself create friction, for instance preventing an educational platform from legally reusing figures from a paper ("}<Ext href="https://www.coalition-s.org/">{"cOAlition S, 2024"}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Subscription publishing works differently. Authors typically assign copyright, or grant an exclusive licence, to the publisher as a condition of publication, so the version of record cannot be freely reproduced or adapted without permission. This does not prevent authors from sharing their accepted manuscript through green open access, subject to the embargo and the restriction that commercial reposting sites, which Elsevier specifically names as impermissible destinations under its sharing policy, remain off limits even after the embargo ends ("}<Ext href="https://www.elsevier.com/about/policies/sharing/policy-faq">{"Elsevier, n.d."}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Researchers wanting to retain more rights than a standard agreement offers are not without recourse. The SPARC Author Addendum, developed with Creative Commons and still in use, is a one-page instrument authors can attach to a copyright transfer agreement to retain specific rights, such as posting the article on a personal website and using it in teaching, while still allowing publication to proceed ("}<Ext href="https://sparcopen.org/our-work/author-rights/sparc-author-addendum-text/">{"SPARC, n.d."}</Ext>{"). Publishers are not obliged to accept an addendum, but many will negotiate once an author raises the question, particularly when a funder mandate is cited."}</p>

            <NumberedHeading id="agreements" num="09">{"Institutional Agreements and Transformative Publishing Deals"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Transformative agreements, sometimes called read-and-publish or publish-and-read deals, are contracts negotiated between a publisher and a library consortium that bundle subscription access with open access publishing rights for researchers at participating institutions. Springer Nature, which signed what it describes as the world’s first read-and-publish agreement with Dutch universities in 2015, reported in its fifth annual open access report that it now holds 101 transformative agreements globally, covering more than 4,400 institutions, after signing nineteen new agreements and renewing seventeen others during 2025, a year in which open access publishing through these agreements grew by twelve percent ("}<Ext href="https://group.springernature.com/de/group/media/press-releases/fifth-open-access-report-shows-tas-remain-key-driver/53043534">{"Springer Nature, 2026"}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The financial mechanics of these deals vary. Under the agreement between the University of California system and Springer Nature, the institution automatically covers the first 1,000 US dollars of the APC for corresponding authors publishing in core Springer imprints, with authors in Nature-branded titles responsible for any remaining balance. Other agreements, such as the one Manipal Academy of Higher Education signed with Springer Nature in 2020 as one of Asia’s earliest transformative agreements, provide full APC coverage across thousands of hybrid and fully open access titles for affiliated authors ("}<Ext href="https://group.springernature.com/de/group/media/press-releases/fifth-open-access-report-shows-tas-remain-key-driver/53043534">{"Springer Nature, 2026"}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Transformative agreements are not without critics. Because many are negotiated nationally or institutionally and often include article volume caps, an author’s ability to publish open access at no personal cost can depend on whether their institution’s annual quota has already been exhausted, a limitation several library consortia explicitly flag to researchers. The agreements also tend to benefit researchers at well-resourced institutions in wealthier countries disproportionately, since smaller or poorer institutions are less likely to have negotiated comparable deals, an asymmetry diamond open access and "}{"Research4Life"}{"-style waivers are partly designed to offset."}</p>

            <NumberedHeading id="choosing" num="10">{"How to Choose Between Open Access and Subscription Journals"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"No single rule governs this decision well, because funder policy, institutional support, disciplinary norms, career stage, and the nature of the research itself pull in different directions depending on the project. A practical framework starts by checking whether a funder mandate applies: researchers funded by a cOAlition S member are generally required to publish open access immediately, with no embargo, under a CC BY licence, which narrows the realistic journal list considerably before anything else comes into play ("}<Ext href="https://www.coalition-s.org/">{"cOAlition S, 2024"}</Ext>{")."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Where no mandate applies, cost and audience become the central questions. A researcher with institutional APC funding or a transformative agreement faces little financial friction either way, so the decision can rest on which journal has the stronger reputation and readership in their subfield. A researcher without such funding has a narrower set of realistic fully open access options unless they qualify for a waiver, which makes green open access, or a diamond open access title if one exists in their field, a financially sensible default."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Audience matters as much as cost. Research with direct relevance to clinical practice, public policy, or technology transfer benefits disproportionately from open access, because the people who most need to act on it often work outside institutions with comprehensive subscription access. Highly specialised, discipline-internal research may instead reach its intended readers just as effectively through a trusted subscription journal, with green open access self-archiving providing a low-cost route to wider visibility."}{" Once you have a shortlist, our guide to "}<Int href="/blog/cover-letter-high-impact-q1-journals">{"writing a compelling cover letter"}</Int>{" shows how to make the case for fit to the editor."}</p>

            <SubHeading>{"Practical Comparison: Open Access vs. Subscription Publishing"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The table below summarises the main trade-offs researchers weigh when deciding where to submit, based on the publisher policies and scholarly-communication sources discussed throughout this article."}</p>

            <DataTable caption={"Table 1. Open access versus subscription publishing: the main trade-offs"} headers={["Evaluation Factor", "Open Access", "Subscription"]} minWidth={760} rows={[
            [<>{"Accessibility"}</>, <>{"Immediate, unrestricted access worldwide to anyone with an internet connection"}</>, <>{"Access limited to paying subscribers or users affiliated with a licensed institution"}</>],
            [<>{"Publication Costs"}</>, <>{"Often funded through an author-facing APC (typically USD 150–6,000+), though diamond and green OA carry no author fee"}</>, <>{"No author fee at submission; costs recovered through institutional subscriptions and licensing fees"}</>],
            [<>{"Copyright and Licensing"}</>, <>{"Authors typically retain copyright; CC BY or CC BY-NC licences are common"}</>, <>{"Copyright or an exclusive licence is usually transferred to the publisher; reuse requires permission"}</>],
            [<>{"Research Visibility"}</>, <>{"Potentially wider reach among non-subscribers and practitioners; citation advantage evidence is mixed"}</>, <>{"Visibility concentrated within subscribing institutions and established disciplinary networks"}</>],
            [<>{"Institutional Funding"}</>, <>{"Increasingly supported via transformative agreements, institutional OA funds, and funder grants"}</>, <>{"Supported through library subscription and consortium licensing budgets"}</>],
            [<>{"Author Rights"}</>, <>{"Authors generally retain reuse, sharing, and immediate deposit rights"}</>, <>{"Authors often grant exclusive rights to the publisher; self-archiving is allowed only after an embargo"}</>],
            [<>{"Reader Access"}</>, <>{"No paywall; free to read, download, and reuse within licence terms"}</>, <>{"Paywalled; requires a subscription, pay-per-view purchase, or institutional access"}</>],
            [<>{"Long-Term Dissemination"}</>, <>{"Preserved via open repositories and DOAJ-indexed infrastructure, remaining accessible indefinitely"}</>, <>{"Preserved via publisher archives; full access remains restricted unless shared later through green OA"}</>]
            ]} />

            <SubHeading>{"A Practical Decision-Making Framework"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Researchers facing a funder mandate for immediate open access with a CC BY licence should prioritise fully compliant gold or diamond open access journals, or a subscription journal participating in a transformative agreement that satisfies the mandate’s terms. Researchers without a mandate but with institutional APC funding can choose freely between subscription and open access based on journal fit and reputation. Researchers without funding or a qualifying waiver are generally best served by green open access self-archiving, or by seeking out a diamond open access title within their field, both of which deliver open dissemination without an author-facing fee."}</p>

            <NumberedHeading id="misconceptions" num="11">{"Common Misconceptions About Open Access Publishing"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"A number of assumptions about open access circulate persistently enough to merit correction. The first is that open access journals are, as a category, lower in quality or less rigorously reviewed than subscription journals, which conflates business model with editorial standard. Thousands of DOAJ-indexed journals apply peer review indistinguishable in rigour from long-established subscription titles, and some of the most selective subscription journals now also offer gold open access at a premium APC, an odd choice if open access itself signalled lower standards."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"A second misconception runs the other way: that subscription status automatically confers prestige. Prestige tracks a journal’s editorial history, indexing, and community standing far more closely than how it recovers costs, and many subscription journals converted entirely to gold open access without any loss of standing, because their reputation was built on editorial track record rather than paywall status."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"A third misconception is that all open access requires payment from the author. Diamond open access journals charge neither reader nor author, and green open access is free by definition ("}<Ext href="https://doaj.org/about">{"DOAJ, 2025"}</Ext>{"). A fourth treats self-archiving as a copyright grey area; in reality green open access is typically an explicit, contractually granted right, subject only to the embargo and sharing restrictions the publisher specifies ("}<Ext href="https://www.elsevier.com/about/policies/sharing/policy-faq">{"Elsevier, n.d."}</Ext>{"). A fifth and more stubborn misconception is that open access guarantees a citation boost large enough to justify any cost. As the mixed and declining citation-advantage evidence shows, the effect is real in some contexts and negligible or absent in others, and should not be the primary reason to choose one model over another ("}<Ext href="https://doi.org/10.1371/journal.pone.0253129">{"Langham-Putrow et al., 2021"}</Ext>{"; "}<Ext href="https://arxiv.org/abs/2206.06874">{"Maddi & Sapinho, 2022"}</Ext>{")."}</p>

            <NumberedHeading id="recommendations" num="12">{"Practical Recommendations for Early-Career and Experienced Researchers"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Early-career researchers, who typically have the least institutional leverage and the tightest budgets, benefit most from treating cost-free routes as the default rather than the exception. Checking DOAJ indexing and OASPA membership before submitting to an unfamiliar open access journal takes only minutes and substantially reduces the risk of publishing in a weak venue. Where a fully open access journal fits but funding is uncertain, applying for a "}{"Research4Life"}{" waiver before submission, rather than after acceptance, avoids a late-stage scramble for funds ("}<Ext href="https://www.elsevier.com/about/policies/sharing/policy-faq">{"Elsevier, n.d."}</Ext>{"; "}<Ext href="https://authors.wiley.com/author-resources/Journal-Authors/open-access/article-publication-charges/waivers-and-discounts.html">{"Wiley, n.d."}</Ext>{"). Where cost makes gold open access impractical, green self-archiving in an institutional repository offers a credible, free compliance route for most funder mandates."}{" Whichever route you choose, a manuscript that is structured to pass the first editorial check moves faster; see our guide to "}<Int href="/blog/structure-q1-journal-paper-pass-desk-review">{"structuring a Q1 journal paper to pass desk review"}</Int>{"."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Researchers with more established careers and larger grants are better placed to use transformative agreements and institutional funds, and to push back on unfavourable publication agreements. Using the SPARC Author Addendum, or simply asking a publisher to retain specific reuse rights, costs little and tends to succeed more often for an established author than for a graduate student submitting a first paper ("}<Ext href="https://sparcopen.org/our-work/author-rights/sparc-author-addendum-text/">{"SPARC, n.d."}</Ext>{"). Senior researchers on editorial boards are also well placed to advocate for transparent waiver policies and peer review standards that do not bend under volume pressure."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Across both groups, the single most useful habit is verifying journal-specific policy directly from the publisher’s own page before submission, since APCs, embargo periods, licence options, and waiver eligibility all vary by journal within the same publisher, sometimes considerably."}{" Tools such as "}<Ext href="https://v2.sherpa.ac.uk/romeo/">{"Sherpa Romeo"}</Ext>{" list publisher self-archiving policies, and "}<Ext href="https://thinkchecksubmit.org">{"Think. Check. Submit."}</Ext>{" helps assess an unfamiliar journal. For the data availability, ethics, and AI declarations that US-based Q1 journals expect alongside the licence, see our guide to "}<Int href="/blog/us-q1-journal-publishing-guide">{"publishing in US-based Q1 journals"}</Int>{"."}</p>

            <NumberedHeading id="conclusion" num="13">{"Conclusion"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Open access and subscription publishing are not competing answers to the same question so much as different trade-offs between who bears the cost of dissemination and when that cost is paid. Subscription publishing concentrates cost on readers and their institutions and leaves authors largely unburdened at the point of submission. Open access, in its gold and hybrid forms, shifts cost toward authors and funders in exchange for immediate, unrestricted reader access, while green and diamond open access attempt, with varying success, to deliver that same reader access without placing the burden on the individual author."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Neither model has proven itself categorically superior on quality, prestige, or even citation impact, and the evidence base on citation advantage in particular remains genuinely contested rather than settled in either direction. What has changed decisively over the past decade is the institutional landscape surrounding the choice: funder mandates, transformative agreements, geographic pricing pilots, and diamond open access initiatives have together made it possible for most researchers, in most fields, to find a compliant and affordable route to publication, provided they are willing to investigate the specific policies of the journal in front of them rather than relying on assumptions about open access or subscription publishing as monolithic categories."}</p>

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
                Choosing a publishing model is one part of getting published. Continue with the rest of the Knowledge Library for journal selection, cover letters, and desk review.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog/fast-review-q1-q2-journals"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Read the journal selection guide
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
              <li><Link href={SLUG} className="transition hover:text-white">Open Access vs Subscription Journals</Link></li>
              <li><Link href="/blog/fast-review-q1-q2-journals" className="transition hover:text-white">Fast-Review Q1/Q2 Journals</Link></li>
              <li><Link href="/blog/cover-letter-high-impact-q1-journals" className="transition hover:text-white">Cover Letter for Q1 Journals</Link></li>
              <li><Link href="/blog/us-q1-journal-publishing-guide" className="transition hover:text-white">Publishing in US-Based Q1 Journals</Link></li>
              <li><Link href="/blog/structure-q1-journal-paper-pass-desk-review" className="transition hover:text-white">Structure a Q1 Paper for Desk Review</Link></li>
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