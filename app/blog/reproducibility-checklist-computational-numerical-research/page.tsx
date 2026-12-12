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

const SLUG = "/blog/reproducibility-checklist-computational-numerical-research";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const SEO_TITLE = "Reproducibility Checklist for Computational Research";
const TITLE =
  "Reproducibility Checklist for Computational and Numerical Research Manuscripts: A Practical Guide for Researchers";
const DESCRIPTION =
  "A practical reproducibility checklist for computational research: document equations, solvers, software, data and verification so others can rerun your results.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: DESCRIPTION,
  keywords: [
    "Reproducibility Checklist for Computational Research",
    "computational research reproducibility",
    "numerical simulation reproducibility",
    "reproducible computational science",
    "reproducibility in numerical analysis",
    "CFD reproducibility checklist",
    "scientific computing best practices",
    "numerical model verification and validation",
    "research code availability",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "ScholarGrid",
    title: `${TITLE} | ScholarGrid`,
    description: DESCRIPTION,
    publishedTime: "2026-12-12T00:00:00Z",
    modifiedTime: "2026-12-12T00:00:00Z",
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
    q: "What is a reproducibility checklist for computational research, and who needs one?",
    a: "It is a structured list of the information and artifacts, including equations, numerical settings, software versions, data and verification evidence, that allow an independent researcher to regenerate your results. Anyone submitting simulations, numerical analysis or machine learning work to a journal can use it, and it is most useful when applied from the start of a project.",
  },
  {
    q: "Is “code available on request” enough?",
    a: "It is the weakest option. Requests are difficult to verify, and the commitment does not outlast changes of address or career. Archiving a tagged release with a DOI, in a repository such as Zenodo, is more durable and lets readers cite the exact version used.",
  },
  {
    q: "How many meshes do I need to show grid independence?",
    a: "Procedures such as that of Celik et al. (2008) use at least three systematically refined meshes with a constant refinement ratio, which allows the observed order of accuracy, Richardson extrapolation and a grid convergence index to be computed for the quantity of interest. Two meshes cannot reveal whether the sequence is converging.",
  },
  {
    q: "What if I use commercial software such as Fluent or COMSOL?",
    a: "Cite the exact version and build, export the case or model settings and any scripts or journal files, archive the meshes and results used for the figures, and describe the physical and numerical models in the paper itself. If the files cannot be shared, state this and provide reduced data and settings.",
  },
  {
    q: "How should I handle randomness in machine learning or physics-informed models?",
    a: "Fix and report the seeds for initialization, sampling and data splitting, enable deterministic modes where available, and run several independent seeds. Report the mean and spread rather than the best run, and list architecture, loss weights, optimizer, learning-rate schedule and stopping criteria.",
  },
  {
    q: "Does a reproducible result mean the result is correct?",
    a: "No. A code can reproduce a wrong answer. Reproducibility lets others check your work, and verification and validation determine whether the numerical solution is accurate and whether the model represents the physical system. A strong manuscript addresses both.",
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
      datePublished: "2026-12-12",
      dateModified: "2026-12-12",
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
          name: "Reproducibility Checklist for Computational Research",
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
  { id: "introduction", title: "Why reproducibility matters" },
  { id: "models", title: "Models and governing equations" },
  { id: "numerical-methods", title: "Numerical methods" },
  { id: "solver-algorithms", title: "Algorithms and solver settings" },
  { id: "software", title: "Software and dependencies" },
  { id: "data", title: "Input data and availability" },
  { id: "verification", title: "Verification and validation" },
  { id: "results", title: "Results and post-processing" },
  { id: "code-sharing", title: "Code sharing and repositories" },
  { id: "problems", title: "Common problems" },
  { id: "checklist", title: "The complete checklist" },
  { id: "example", title: "Worked example: non-Newtonian CFD" },
  { id: "recommendations", title: "Final recommendations" },
  { id: "faq", title: "FAQs" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/us-q1-journal-publishing-guide",
    title: "Publishing in US-Based Q1 Journals",
    text: "Reviewer expectations, reproducibility packages, and how to declare AI use.",
  },
  {
    href: "/blog/publication-ready-figures-python-matlab",
    title: "Publication-Ready Figures in Python and MATLAB",
    text: "DPI, colorblind palettes, and typography rules for top journals.",
  },
  {
    href: "/blog/python-vs-matlab-scientific-computing",
    title: "Python vs MATLAB for Scientific Computing",
    text: "Compare solvers, visualization, machine learning, and cost to choose a research tool.",
  },
  {
    href: "/blog/peer-review-response-strategy-tough-reviewers",
    title: "Peer Review Response Strategy",
    text: "Answer tough reviewers with evidence, courtesy, and a complete response letter.",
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

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 rounded-r-xl border-l-4 border-blue-800 bg-blue-50/70 px-5 py-4 text-[15px] leading-[1.85] text-slate-700">
      {children}
    </p>
  );
}

/** Display equation with its number set at the right */
function Equation({
  children,
  number,
}: {
  children: React.ReactNode;
  number: string;
}) {
  return (
    <div className="my-5 flex items-center gap-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 px-4 py-5">
      <div className="min-w-0 flex-1 text-center font-serif text-[17px] italic leading-relaxed text-slate-900">
        {children}
      </div>
      <span className="shrink-0 font-serif text-[15px] text-slate-500">
        {number}
      </span>
    </div>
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
<>{"ACM. (2020). Artifact review and badging, Version 1.1. Association for Computing Machinery. "}<Ext href={"https://www.acm.org/publications/policies/artifact-review-and-badging-current"}>{"https://www.acm.org/publications/policies/artifact-review-and-badging-current"}</Ext></>,
<>{"ASME. (2009). Standard for verification and validation in computational fluid dynamics and heat transfer (ASME V&V 20-2009). American Society of Mechanical Engineers."}</>,
<>{"Barba, L. A. (2018). Terminologies for reproducible research. arXiv:1802.03311. "}<Ext href={"https://arxiv.org/abs/1802.03311"}>{"https://arxiv.org/abs/1802.03311"}</Ext></>,
<>{"Boettiger, C. (2015). An introduction to Docker for reproducible research. ACM SIGOPS Operating Systems Review, 49(1), 71–79. "}<Ext href={"https://doi.org/10.1145/2723872.2723882"}>{"https://doi.org/10.1145/2723872.2723882"}</Ext></>,
<>{"Celik, I. B., Ghia, U., Roache, P. J., Freitas, C. J., Coleman, H., & Raad, P. E. (2008). Procedure for estimation and reporting of uncertainty due to discretization in CFD applications. Journal of Fluids Engineering, 130(7), 078001. "}<Ext href={"https://doi.org/10.1115/1.2960953"}>{"https://doi.org/10.1115/1.2960953"}</Ext></>,
<>{"Courant, R., Friedrichs, K., & Lewy, H. (1928). Über die partiellen Differenzengleichungen der mathematischen Physik. Mathematische Annalen, 100, 32–74. "}<Ext href={"https://doi.org/10.1007/BF01448839"}>{"https://doi.org/10.1007/BF01448839"}</Ext></>,
<>{"Donoho, D. L. (2010). An invitation to reproducible computational research. Biostatistics, 11(3), 385–388. "}<Ext href={"https://doi.org/10.1093/biostatistics/kxq028"}>{"https://doi.org/10.1093/biostatistics/kxq028"}</Ext></>,
<>{"Ghia, U., Ghia, K. N., & Shin, C. T. (1982). High-Re solutions for incompressible flow using the Navier–Stokes equations and a multigrid method. Journal of Computational Physics, 48(3), 387–411. "}<Ext href={"https://doi.org/10.1016/0021-9991(82"}>{"https://doi.org/10.1016/0021-9991(82)90058-4"}</Ext>{"90058-4)"}</>,
<>{"GitHub Docs. Referencing and citing content. GitHub, Inc. "}<Ext href={"https://docs.github.com/en/repositories/archiving-a-github-repository/referencing-and-citing-content"}>{"https://docs.github.com/en/repositories/archiving-a-github-repository/referencing-and-citing-content"}</Ext></>,
<>{"Goldberg, D. (1991). What every computer scientist should know about floating-point arithmetic. ACM Computing Surveys, 23(1), 5–48. "}<Ext href={"https://doi.org/10.1145/103162.103163"}>{"https://doi.org/10.1145/103162.103163"}</Ext></>,
<>{"Goodman, S. N., Fanelli, D., & Ioannidis, J. P. A. (2016). What does research reproducibility mean? Science Translational Medicine, 8(341), 341ps12. "}<Ext href={"https://doi.org/10.1126/scitranslmed.aaf5027"}>{"https://doi.org/10.1126/scitranslmed.aaf5027"}</Ext></>,
<>{"Higham, N. J. (2002). Accuracy and stability of numerical algorithms (2nd ed.). SIAM. "}<Ext href={"https://doi.org/10.1137/1.9780898718027"}>{"https://doi.org/10.1137/1.9780898718027"}</Ext></>,
<>{"National Academies of Sciences, Engineering, and Medicine. (2019). Reproducibility and replicability in science. The National Academies Press. "}<Ext href={"https://doi.org/10.17226/25303"}>{"https://doi.org/10.17226/25303"}</Ext></>,
<>{"Oberkampf, W. L., & Roy, C. J. (2010). Verification and validation in scientific computing. Cambridge University Press. "}<Ext href={"https://doi.org/10.1017/CBO9780511760396"}>{"https://doi.org/10.1017/CBO9780511760396"}</Ext></>,
<>{"Oberkampf, W. L., & Trucano, T. G. (2002). Verification and validation in computational fluid dynamics. Progress in Aerospace Sciences, 38(3), 209–272. "}<Ext href={"https://doi.org/10.1016/S0376-0421(02"}>{"https://doi.org/10.1016/S0376-0421(02)00005-2"}</Ext>{"00005-2)"}</>,
<>{"Peng, R. D. (2011). Reproducible research in computational science. Science, 334(6060), 1226–1227. "}<Ext href={"https://doi.org/10.1126/science.1213847"}>{"https://doi.org/10.1126/science.1213847"}</Ext></>,
<>{"Pineau, J., Vincent-Lamarre, P., Sinha, K., Larivière, V., Beygelzimer, A., d’Alché-Buc, F., Fox, E., & Larochelle, H. (2021). Improving reproducibility in machine learning research. Journal of Machine Learning Research, 22(164), 1–20. "}<Ext href={"https://jmlr.org/papers/v22/20-303.html"}>{"https://jmlr.org/papers/v22/20-303.html"}</Ext></>,
<>{"Roache, P. J. (1997). Quantification of uncertainty in computational fluid dynamics. Annual Review of Fluid Mechanics, 29, 123–160. "}<Ext href={"https://doi.org/10.1146/annurev.fluid.29.1.123"}>{"https://doi.org/10.1146/annurev.fluid.29.1.123"}</Ext></>,
<>{"Roache, P. J. (1998). Verification and validation in computational science and engineering. Hermosa Publishers."}</>,
<>{"Sandve, G. K., Nekrutenko, A., Taylor, J., & Hovig, E. (2013). Ten simple rules for reproducible computational research. PLoS Computational Biology, 9(10), e1003285. "}<Ext href={"https://doi.org/10.1371/journal.pcbi.1003285"}>{"https://doi.org/10.1371/journal.pcbi.1003285"}</Ext></>,
<>{"Smith, A. M., Katz, D. S., Niemeyer, K. E., & FORCE11 Software Citation Working Group. (2016). Software citation principles. PeerJ Computer Science, 2, e86. "}<Ext href={"https://doi.org/10.7717/peerj-cs.86"}>{"https://doi.org/10.7717/peerj-cs.86"}</Ext></>,
<>{"Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J., et al. (2016). The FAIR Guiding Principles for scientific data management and stewardship. Scientific Data, 3, 160018. "}<Ext href={"https://doi.org/10.1038/sdata.2016.18"}>{"https://doi.org/10.1038/sdata.2016.18"}</Ext></>,
<>{"Wilson, G., Aruliah, D. A., Brown, C. T., et al. (2014). Best practices for scientific computing. PLoS Biology, 12(1), e1001745. "}<Ext href={"https://doi.org/10.1371/journal.pbio.1001745"}>{"https://doi.org/10.1371/journal.pbio.1001745"}</Ext></>,
<>{"Wilson, G., Bryan, J., Cranston, K., Kitzes, J., Nederbragt, L., & Teal, T. K. (2017). Good enough practices in scientific computing. PLoS Computational Biology, 13(6), e1005510. "}<Ext href={"https://doi.org/10.1371/journal.pcbi.1005510"}>{"https://doi.org/10.1371/journal.pcbi.1005510"}</Ext></>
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
                Research Methods
              </span>
            </nav>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Research Methods
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Scientific Computing
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-12">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Clock size={14} aria-hidden="true" />
                25 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              Reproducibility Checklist for Computational and Numerical Research
              Manuscripts: A Practical Guide for Researchers
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-blue-100/90 sm:text-lg sm:leading-8">
              Document equations, solvers, software, data, and verification so
              that an independent reader can rerun your results, with a
              checklist to complete before journal submission.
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
                    Research Methods and Scientific Computing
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
            <NumberedHeading id="introduction" num="01">{"Introduction: Why Computational Reproducibility Matters"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"A reviewer who receives a CFD manuscript with a convergence plot but no solver tolerance, or a machine learning paper reporting one “best” run without a random seed, cannot tell whether the result reflects the physics, the algorithm, or luck. A simulation is the end of a long chain of decisions: the model and its closure, the discretization, the mesh, the solver and its tolerances, the software build, the input parameters, and the post-processing that turns fields into figures. A typical methods section records only a fraction of that chain."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Donoho (2010) argued that a computational result is an advertisement of scholarship whose real content is the code and data behind it, and Peng (2011) described reproducibility as a spectrum from the bare publication to full release of code, data and executable instructions."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Vocabulary is a real source of confusion (Barba, 2018; Goodman et al., 2016). Table 1 summarizes the definitions most authors meet. Here, a result is reproducible when an independent reader, starting from the published inputs and described methods, can regenerate the reported numbers and figures within a stated numerical tolerance. Bitwise identity is unrealistic across compilers, processors and parallel decompositions, so the useful question is whether differences are quantified and small relative to the claims."}</p>

            <DataTable caption={"Table 1. Repeatability, reproducibility and replicability, with qualifications that matter in numerical work."} headers={["Term", "Common definitions (ACM badging; National Academies, 2019)", "Qualification for numerical research"]} minWidth={680} rows={[
            [<>{"Repeatability"}</>, <>{"ACM: the same team obtains the same result with the same setup."}</>, <>{"Not guaranteed: unseeded random numbers, loose adaptive tolerances and non-deterministic parallel reductions can break it."}</>],
            [<>{"Reproducibility"}</>, <>{"ACM: a different team, using the authors’ artifacts, obtains the same result. National Academies: consistent results from the same data, steps, methods and code."}</>, <>{"Needs available code and data. “Same” means agreement within a stated tolerance, and depends on library versions and hardware."}</>],
            [<>{"Replicability"}</>, <>{"ACM: a different team, with an independent setup, obtains the same result. National Academies: consistent results across studies that each obtain their own data."}</>, <>{"Includes independent re-implementation. A failure may reveal model-form sensitivity, not an error. ACM reversed its earlier use of these two terms in 2020."}</>]
            ]} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Numerical research has an added reason for care. Every number is an approximation carrying discretization, iterative and round-off error, so an average Nusselt number is meaningless without the mesh, tolerance and definition behind it. Reproducibility is also not correctness: a code can faithfully reproduce a wrong answer, which is why Section 7 treats verification and validation as part of the package. The sections below follow the pipeline in Figure 1, and Section 11 distills them into a checklist."}</p>

            <Figure src="/blogs/fig97.png" alt="Reproducible computational research workflow from mathematical formulation to publication of the research artifact" width={1130} height={827} maxW="max-w-3xl" caption={"Figure 1. Reproducible computational research workflow from mathematical formulation to publication of the research artifact. Verification (solving the equations correctly) and validation (solving the correct equations) are distinct stages; failures send work back to the implementation or the model."} />

            <NumberedHeading id="models" num="02">{"Mathematical Models, Governing Equations, and Physical Assumptions"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The equations in a manuscript should be the equations the code solves, in the form it solves them. Mismatches are common: the paper shows a textbook conservative form while the code uses a nondimensional variant, or a term dropped during implementation never leaves the derivation. For an incompressible, heat-conducting viscous flow, a complete statement has this structure:"}</p>

            <Equation number={"(1)"}>{"∇·u = 0"}</Equation>

            <Equation number={"(2)"}>{"ρ(∂u/∂t + u·∇u) = −∇p + ∇·τ + f,   τ = 2μ(γ̇, T) D"}</Equation>

            <Equation number={"(3)"}>{"ρcₚ(∂T/∂t + u·∇T) = ∇·(k∇T) + Φ,   Φ = τ:D"}</Equation>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"with D = ½(∇u + ∇uᵀ) and γ̇ = √(2 D:D). State which terms are retained. Viscous dissipation, buoyancy and variable properties are the usual candidates for removal, and each omission needs a justification, ideally a magnitude estimate through a dimensionless group."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Naming a constitutive model is not enough. Power-law, Carreau and Herschel–Bulkley fluids each carry parameters whose values, units and validity range shape the flow. Models with singular viscosity at zero shear rate, such as the power law with n < 1 or yield-stress models, are almost always regularized through a cutoff, a bi-viscosity approximation or exponential smoothing. That regularization parameter is a numerical choice that can change the solution near a channel centerline or an unyielded region, so it belongs in the paper."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"List boundary and initial conditions boundary by boundary, with type, value and location. For inflow, say whether the profile is fully developed, uniform or precursor-computed. For outflow, state the condition and show the domain is long enough that it does not contaminate the region of interest; for truncated unbounded domains, report the truncation distance and sensitivity to it. Give geometry with units and state any planar or axisymmetric idealization."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Dimensionless groups are a frequent source of silent ambiguity. For a non-Newtonian fluid there is no single Reynolds number, since it depends on how a characteristic viscosity is defined, and a Nusselt number depends on whether it is local or averaged, which temperature difference it uses, and which length scale it carries. Define every group by an explicit expression with its reference scales. If a similarity transformation reduces the problem to ordinary differential equations, present both the transformed boundary value problem and the mapping back to physical variables, since errors tend to hide there. Keep notation identical between manuscript and code."}</p>

            <NumberedHeading id="numerical-methods" num="03">{"Numerical Methods and Computational Implementation"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"A reader should be able to tell which discretization produced the results and at what formal order. Every choice that could change numerical error is part of the method."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"For "}<strong>{"finite differences"}</strong>{", give stencils and order, boundary treatment (one-sided formulas, ghost points) and any grid-stretching function. For "}<strong>{"finite volumes"}</strong>{", state the variable arrangement, convection scheme and limiter, gradient reconstruction, face interpolation against pressure–velocity decoupling, and the coupling algorithm. For "}<strong>{"finite elements"}</strong>{", report element families and degrees (for example a Taylor–Hood pair), quadrature, stabilization such as SUPG with its parameter, and mesh generator settings. For "}<strong>{"collocation and spectral methods"}</strong>{", specify the basis, node distribution and count, any domain mapping, and how conditioning and aliasing were handled; results on Chebyshev grids can depend on how a semi-infinite domain is truncated and mapped."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Mesh description is more than a cell count: report topology, minimum and maximum spacing, wall clustering and growth ratio, and quality metrics, and archive the mesh if it cannot be printed. For transient runs, name the time integrator, whether the step is fixed or adaptive, and the resulting Courant number range. Explicit schemes face stability limits of the kind analyzed by Courant, Friedrichs and Lewy (1928), and stating the step relative to the limit lets readers judge instability risk."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4"><strong>{"Grid independence"}</strong>{" should be shown on at least three systematically refined meshes with constant refinement ratio r, applied to the quantity of interest. Celik et al. (2008) give a standard procedure. With solutions f₁ (finest) to f₃ (coarsest), the observed order is p = ln[(f₃ − f₂)/(f₂ − f₁)] / ln r, and the fine-grid convergence index is GCI = Fₛ|ε|/(rᵖ − 1), with ε the relative difference between successive solutions and Fₛ = 1.25 for three-grid studies. If p departs markedly from the formal order, explain why. “Results were mesh independent” gives the reader nothing to check."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4"><strong>{"Convergence criteria"}</strong>{" need equal specificity. A residual target of 10⁻⁶ is uninterpretable without the normalization, which differs between solvers, and a falling residual can hide a drifting integral quantity, so monitor and state criteria for the outputs you report. Finally, report floating-point precision. Double precision has unit roundoff near 1.1×10⁻¹⁶, and Goldberg (1991) and Higham (2002) explain how rounding and non-associative addition make results depend on operation order, which matters when the order of a parallel reduction changes with the process count."}</p>

            <NumberedHeading id="solver-algorithms" num="04">{"Algorithmic Transparency and Solver Configuration"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Describing the discretization says what equations were produced; describing the algorithm says how they were solved. The two can give different answers when a nonlinear system has several solutions or iteration stops early. State the coupling strategy, the linearization of terms such as shear-dependent viscosity (Picard or Newton), under-relaxation factors, the linear solver and preconditioner, and the tolerance and iteration limit at each level. Distinguish relative from absolute tolerances: a relative tolerance on a quantity near zero may be unattainable, and an absolute one on a large quantity may be too loose."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Initial guesses deserve explicit mention for nonlinear boundary value problems, since shooting, collocation-based solvers and Newton iterations can converge to different solutions, or fail, depending on the starting profile. If the published curves come from parameter continuation, state the order in which parameters were stepped, and the criterion if a branch was chosen among several."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Packaged solvers carry defaults, and defaults change. MATLAB’s ode45 and SciPy’s solve_ivp both default to a relative tolerance of 10⁻³ and an absolute tolerance of 10⁻⁶, rarely adequate for a sensitive problem. Mathematica’s NDSolve depends on the Method, PrecisionGoal, AccuracyGoal, WorkingPrecision and MaxSteps options. Record the values actually used, even when they equal the defaults, instead of writing “default settings.” For commercial packages, export the case settings and solver log and cite the exact version."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Stochastic methods add another layer. For physics-informed networks or other machine learning components, report architecture, loss and its term weights, how training points are sampled, initialization, optimizer and learning-rate schedule, batch size, stopping criterion, and the data split. Fix and report seeds, and note that GPU kernels can remain non-deterministic unless deterministic modes are enabled. A single seed is an anecdote: report the mean and spread over several independent runs, not the best one. Pineau et al. (2021) provide a useful machine learning checklist."}</p>

            <NumberedHeading id="software" num="05">{"Software, Programming Environments, and Dependencies"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Two researchers running the same script can obtain different results because the software underneath differs: a linear algebra backend changes the order of floating-point operations, a library update alters a default tolerance, and a language release changes edge-case behavior. The environment is part of the method."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Record the operating system, the language and runtime version (a specific MATLAB release with toolboxes, a Python interpreter version, a Mathematica version number), and the exact version of every package that affects numerical output. In Python, that means a pinned requirements or environment file, ideally with a lock file, rather than package names alone; a script beginning with import numpy does not say which NumPy made the figure. For compiled codes add the compiler, optimization flags, and MPI, BLAS and LAPACK implementations. Hardware belongs in the paper when it changes the computation: processor or GPU model, process count and domain decomposition."}{" If you are still choosing between environments, our "}<Int href="/blog/python-vs-matlab-scientific-computing">Python vs MATLAB comparison</Int>{" covers solvers, visualization, and cost."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Containers such as Docker (Boettiger, 2015) make an environment easier to rebuild, but they do not pin hardware, so they complement a written list of versions. Cite the software used (Smith et al., 2016), and avoid “latest version,” which has no fixed meaning after the day it was written."}</p>

            <NumberedHeading id="data" num="06">{"Input Data, Physical Parameters, and Data Availability"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Tabulate parameters with symbol, meaning, value, unit and source, and separate dimensional inputs from derived dimensionless groups. When a group such as a Reynolds number is varied in a parametric study, say which dimensional quantity was changed, since several choices give the same group value but differ in other respects."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Property data need provenance. If rheological parameters come from a fit to measured viscosity curves, report the fitting method, the shear-rate and temperature range, and parameter uncertainty, and flag extrapolation. When values come from earlier papers, check that their definitions match the model."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Describe preprocessing well enough to redo it: filtering, outlier removal, normalization, unit conversion, resampling, and train and test partitions. Archive raw and processed data. The FAIR principles (Wilkinson et al., 2016) frame the goal: data findable through persistent identifiers, accessible through standard protocols, interoperable through open formats, and reusable through clear licensing and provenance. In practice, use CSV, HDF5 or VTK-family files, a README describing every column and unit, and a license."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"A data availability statement should say where the data are, how to cite them, and what is withheld and why. If full simulation fields are too large, deposit the inputs needed to regenerate them and the reduced data behind each figure. “Available on request” is the weakest option, since it cannot be checked and authors change institutions."}{" Our guide to "}<Int href="/blog/us-q1-journal-publishing-guide">publishing in US-based Q1 journals</Int>{" explains what editors and reviewers now expect from a reproducibility package and a data availability statement."}</p>

            <NumberedHeading id="verification" num="07">{"Numerical Verification, Model Validation, and Reliability"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Verification asks whether the equations are solved correctly; validation asks whether the right equations were solved, that is, whether the model represents the physical system (Roache, 1997, 1998; Oberkampf and Trucano, 2002). Agreement with another numerical study shows consistency between codes, not fidelity to nature."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4"><strong>{"Code verification"}</strong>{" is strongest against an exact or manufactured solution, where a smooth function is chosen, its residual is added as a source term, and the code must recover it at the expected order (Roache, 1998; Oberkampf and Roy, 2010). Fully developed power-law channel flow has a closed form (Section 12). "}<strong>{"Solution verification"}</strong>{" estimates numerical error in a given simulation through grid convergence (Section 3), time-step refinement, iterative convergence, and sensitivity to domain length and outflow placement."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4"><strong>{"Validation"}</strong>{" compares the model with experiments or benchmarks whose uncertainty is known. ASME V&V 20 frames it as a comparison accounting for numerical, input and experimental uncertainty, not overlaid curves. Benchmarks such as the lid-driven cavity of Ghia et al. (1982) remain useful for Newtonian limits, which a more complex model should recover. Use quantitative measures (L² and maximum norms) rather than “good agreement,” and state the range of conditions covered."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4"><strong>{"Conservation checks"}</strong>{" are cheap and informative: global mass balance, and an energy balance matching boundary heat transfer to enthalpy flux plus dissipation, reported as relative imbalances. "}<strong>{"Sensitivity analysis"}</strong>{" completes the picture: vary regularization constants, domain length, inlet condition and property correlations, and report how far the quantity of interest moves."}</p>

            <NumberedHeading id="results" num="08">{"Results, Figures, Tables, and Post-Processing"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Between the raw solution and the published figure sits work that is rarely described: extraction of lines and surfaces, averaging, interpolation, derived quantities, smoothing and plotting. Each step can change what a reader sees. Trace every figure and table to a script and input data, map figure to script to data in the repository, and regenerate figures with one command rather than assembling them by hand."}{" For export formats, DPI, colorblind-safe palettes, and typography, see our guide to "}<Int href="/blog/publication-ready-figures-python-matlab">publication-ready figures in Python and MATLAB</Int>{"."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Define each quantity precisely: local or averaged Nusselt number and over which surface, which bulk temperature, the averaging window for statistically steady quantities, and profile sampling locations. Interpolation to a plotting grid can distort gradients, so compute wall fluxes and shear stresses from the solver’s gradients on the native mesh. State any smoothing kernel or window and why it was used. Use perceptually uniform colormaps, labeled axes with units, and consistent scales for compared panels."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Report only as many significant digits as the accuracy supports; six digits for a quantity with 10⁻³ discretization uncertainty overstates. In parametric studies, record the full parameter grid, including cases that failed to converge, since silent omission biases the picture, and deposit plotted data in open formats."}</p>

            <NumberedHeading id="code-sharing" num="09">{"Code Sharing, Version Control, and Research Repositories"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Git gives a project a history that explains how results were produced, and Wilson et al. (2014, 2017) list version control among the basic practices of scientific computing, with modular code, testing and documentation. GitHub suits development but is not an archive, since repositories can be altered or deleted. Create a tagged release of the code used in the paper and archive it where persistent identifiers are issued. Zenodo can archive GitHub releases and assign a DOI to each, so the manuscript can cite the exact snapshot (see GitHub’s guidance on referencing and citing repository content)."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"A README is the front door: purpose, supported platforms, installation, the commands that reproduce each figure and table, expected outputs and runtime, required data, license, and how to cite. A CITATION.cff file lets hosting services generate citations. A license is essential, because without one a repository is typically all rights reserved and cannot lawfully be reused; MIT, BSD and Apache-2.0 are common for software and Creative Commons for data and text."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Tests belong to the artifact: unit tests, and regression tests comparing outputs with stored reference values and stated tolerances, show that the code still works on a new machine. ACM artifact review and badging recognizes such effort with badges such as Artifacts Available and Results Reproduced. Keep repositories clean: no credentials, absolute paths, or large binaries in the history."}</p>

            <NumberedHeading id="problems" num="10">{"Common Reproducibility Problems in Computational Manuscripts"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5"><strong>{"Unspecified settings"}</strong>{" such as “default tolerances” defer decisions to a version the reader may not have. "}<strong>{"Weak grid studies"}</strong>{", with two meshes or a surrogate quantity, do not establish independence. "}<strong>{"Unnormalized convergence"}</strong>{" leaves iterative error unknown. "}<strong>{"Ambiguous dimensionless numbers"}</strong>{" cannot be matched against other work. "}<strong>{"Manuscript–code mismatches"}</strong>{", through nondimensionalization or a dropped term, are among the hardest problems to detect later. "}<strong>{"Hidden regularization"}</strong>{" changed during debugging and not recorded can shift results near stagnation points and yield surfaces."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4"><strong>{"Manual figure editing"}</strong>{" in a graphics program leaves no trace. "}<strong>{"Unrecorded randomness"}</strong>{" makes stochastic workflows irreproducible even for their authors. "}<strong>{"Qualitative validation"}</strong>{" with overlaid curves cannot be assessed. "}<strong>{"Availability on request"}</strong>{" is hard to verify and rarely outlasts careers. Most are byproducts of research under time pressure, which is the best argument for adopting the checklist at the start of a project."}</p>

            <NumberedHeading id="checklist" num="11">{"Complete Reproducibility Checklist Before Journal Submission"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Table 2 maps each component to the documentation it needs; Table 3 turns the discussion into items authors can verify independently."}</p>

            <DataTable caption={"Table 2. Documentation required for the main components of a computational study."} headers={["Component", "Documentation required", "Why it matters"]} minWidth={680} rows={[
            [<>{"Mathematical model"}</>, <>{"Equations as solved, constitutive law, regularization, assumptions, boundary and initial conditions."}</>, <>{"Defines the physics solved."}</>],
            [<>{"Discretization and mesh"}</>, <>{"Method, order, stencil or element, mesh metrics, archived mesh files."}</>, <>{"Sets discretization error."}</>],
            [<>{"Time and iteration"}</>, <>{"Integrator, step control, stability numbers, normalized convergence criteria."}</>, <>{"Controls temporal and iterative error."}</>],
            [<>{"Solver"}</>, <>{"Algorithm, relaxation, linear solvers, tolerances, initial guesses."}</>, <>{"Can change the converged solution."}</>],
            [<>{"Stochastic components"}</>, <>{"Architecture, loss, optimizer, seeds, splits, number of runs."}</>, <>{"Run-to-run variance can rival effects."}</>],
            [<>{"Software environment"}</>, <>{"Versions of runtime, packages, compilers, libraries; hardware; lock file."}</>, <>{"Changes defaults and operation order."}</>],
            [<>{"Input data"}</>, <>{"Parameter table with units and sources, raw and processed data, license."}</>, <>{"Errors propagate downstream."}</>],
            [<>{"Verification and validation"}</>, <>{"Exact solutions, grid convergence, conservation, benchmarks, error metrics."}</>, <>{"Separates error from correctness."}</>],
            [<>{"Post-processing"}</>, <>{"Figure scripts, quantity definitions, interpolation, smoothing."}</>, <>{"Can change conclusions."}</>],
            [<>{"Archival"}</>, <>{"Tagged release, DOI, README, license, tests."}</>, <>{"Makes the rest obtainable."}</>]
            ]} />

            <DataTable caption={"Table 3. Reproducibility checklist for computational and numerical research manuscripts."} headers={["Item", "Check"]} minWidth={560} rows={[
            { group: "A. Mathematical formulation" },
            [<>{"A1"}</>, <>{"Equations are stated as solved, with retained and omitted terms listed."}</>],
            [<>{"A2"}</>, <>{"Constitutive model, parameters, units, validity range and regularization are given."}</>],
            [<>{"A3"}</>, <>{"Initial and boundary conditions are listed per boundary with type, value and location."}</>],
            [<>{"A4"}</>, <>{"Geometry is dimensioned, and dimensional or nondimensional form is stated."}</>],
            { group: "B. Physical assumptions and parameters" },
            [<>{"B1"}</>, <>{"Each assumption is justified, ideally by a dimensionless estimate."}</>],
            [<>{"B2"}</>, <>{"Every dimensionless group has an explicit definition with reference scales."}</>],
            [<>{"B3"}</>, <>{"A parameter table gives symbol, value, unit and source for each input."}</>],
            [<>{"B4"}</>, <>{"Sweep ranges are reported, including failed or excluded cases."}</>],
            { group: "C. Numerical methodology" },
            [<>{"C1"}</>, <>{"Method, formal order, and stencil or element type are specified."}</>],
            [<>{"C2"}</>, <>{"Mesh type, size, spacing and quality metrics are reported, and meshes archived."}</>],
            [<>{"C3"}</>, <>{"Time integrator, step control and stability numbers are given."}</>],
            [<>{"C4"}</>, <>{"Convection scheme, limiters, stabilization and floating-point precision are stated."}</>],
            { group: "D. Solver and convergence settings" },
            [<>{"D1"}</>, <>{"Algorithm, linearization, relaxation factors and initial guesses are described."}</>],
            [<>{"D2"}</>, <>{"Linear solvers, preconditioners, tolerances and iteration limits are listed."}</>],
            [<>{"D3"}</>, <>{"Residual normalization, thresholds and criteria on monitored outputs are given."}</>],
            [<>{"D4"}</>, <>{"Seeds, hyperparameters, optimizer settings and number of runs are reported."}</>],
            { group: "E. Computational environment" },
            [<>{"E1"}</>, <>{"Operating system, runtime and package versions are listed exactly."}</>],
            [<>{"E2"}</>, <>{"An environment file, lock file or container recipe is archived."}</>],
            [<>{"E3"}</>, <>{"Compiler, flags, MPI, BLAS and LAPACK are named for compiled codes."}</>],
            [<>{"E4"}</>, <>{"Hardware and parallel layout are given; commercial software is cited by version."}</>],
            { group: "F. Input data and preprocessing" },
            [<>{"F1"}</>, <>{"Sources and validity ranges of external data are cited."}</>],
            [<>{"F2"}</>, <>{"Raw and processed data are archived, with preprocessing scripted or exact."}</>],
            [<>{"F3"}</>, <>{"Open data formats and a data dictionary with units are provided."}</>],
            [<>{"F4"}</>, <>{"A data availability statement says where data are and what is withheld."}</>],
            { group: "G. Verification and validation" },
            [<>{"G1"}</>, <>{"Code verification against exact or manufactured solutions shows observed order."}</>],
            [<>{"G2"}</>, <>{"Three or more meshes give observed order and GCI or equivalent."}</>],
            [<>{"G3"}</>, <>{"Time-step, iterative, domain-size and outflow sensitivity are assessed."}</>],
            [<>{"G4"}</>, <>{"Mass and energy imbalances and quantitative validation errors are reported."}</>],
            { group: "H. Results and visualization" },
            [<>{"H1"}</>, <>{"Each figure and table maps to a script and data, runnable with one command."}</>],
            [<>{"H2"}</>, <>{"Every reported quantity is defined precisely."}</>],
            [<>{"H3"}</>, <>{"Interpolation, smoothing and averaging are declared."}</>],
            [<>{"H4"}</>, <>{"Significant digits match numerical uncertainty; axes carry units."}</>],
            { group: "I. Code and research artifacts" },
            [<>{"I1"}</>, <>{"Code is version controlled and the submission version is tagged."}</>],
            [<>{"I2"}</>, <>{"The tagged release is archived with a DOI."}</>],
            [<>{"I3"}</>, <>{"The README, license, citation file and tests are present."}</>],
            [<>{"I4"}</>, <>{"A clean-machine run has succeeded."}</>],
            { group: "J. Manuscript and supplementary documentation" },
            [<>{"J1"}</>, <>{"Methods text matches archived code and settings."}</>],
            [<>{"J2"}</>, <>{"Code and data statements carry persistent identifiers."}</>],
            [<>{"J3"}</>, <>{"Software and datasets appear in the reference list."}</>],
            [<>{"J4"}</>, <>{"Limitations and failed configurations are stated, and an outside colleague has tried the instructions."}</>]
            ]} />

            <NumberedHeading id="example" num="12">{"Practical Example: Reproducibility of a Non-Newtonian CFD Study with Heat Transfer"}</NumberedHeading>

            <Callout><strong>{"Hypothetical example."}</strong>{" The geometry, parameter values, mesh sizes and solver settings below are invented to illustrate documentation. No simulation was run and no results are reported. Items a real study must supply are marked as placeholders."}</Callout>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Consider a hypothetical study of steady laminar flow of an incompressible shear-thinning fluid in a heated two-dimensional channel of half-height h and length L. The fluid enters at Tᵢₙ, the walls are held at Tᵂ > Tᵢₙ, and the quantity of interest is the local Nusselt number along the channel."}</p>

            <SubHeading>{"12.1 Formulation, assumptions and boundary conditions"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The model assumes steady, laminar, two-dimensional flow with constant density, specific heat and conductivity, no body force and no-slip walls. Viscosity follows a regularized power law with temperature-dependent consistency index:"}</p>

            <Equation number={"(4)"}>{"μ"}<sub>{"eff"}</sub>{" = K(T)(γ̇² + ε²)"}<sup>{"(n−1)/2"}</sup>{",   K(T) = K₀ exp[−β(T − Tᵢₙ)]"}</Equation>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Here n is the flow-behavior index, β the thermal sensitivity, and ε a regularization shear rate that keeps viscosity finite on the centerline when n < 1; the manuscript should report sensitivity to ε. Viscous dissipation is neglected, justified by the Brinkman number Br = K₀Uⁿ⁺¹D¹⁻ⁿ/(kΔT), with D = 2h and ΔT = Tᵂ − Tᵢₙ. For the illustrative inputs in Table 4, Br is of order 10⁻⁵, supporting that choice."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"At the inlet, the isothermal fully developed power-law profile is imposed at T = Tᵢₙ, where K = K₀. Between parallel plates it has the closed form"}</p>

            <Equation number={"(5)"}>{"u(y) = [n/(n+1)] (G/K₀)"}<sup>{"1/n"}</sup>{" [h"}<sup>{"(n+1)/n"}</sup>{" − |y|"}<sup>{"(n+1)/n"}</sup>{"]"}</Equation>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"with G = −dp/dx and mean velocity U = [n/(2n+1)] (G/K₀)<sup>1/n</sup> h<sup>(n+1)/n</sup>. The walls carry u = 0 and T = Tᵂ; the outlet carries zero normal stress and ∂T/∂x = 0. A domain-length sensitivity test should confirm the outlet is far enough downstream. Dimensionless groups use a reference viscosity μᵣ = K₀(U/D)ⁿ⁻¹: Re = ρUD/μᵣ and Pr = cₚμᵣ/k. The local Nusselt number is Nu = hᶜD/k with hᶜ = qᵂ/(Tᵂ − Tᵇ), qᵂ = −k∂T/∂y at the wall, and Tᵇ the mixing-cup temperature ∫u T dy/∫u dy."}</p>

            <DataTable caption={"Table 4. Illustrative parameter table (hypothetical values chosen only to demonstrate the format)."} headers={["Parameter", "Symbol", "Value (illustrative)", "Note for the manuscript"]} minWidth={780} rows={[
            [<>{"Flow-behavior index"}</>, <>{"n"}</>, <>{"0.6"}</>, <>{"Cite source and range of the fit."}</>],
            [<>{"Consistency index"}</>, <>{"K₀"}</>, <>{"0.1 Pa·sⁿ"}</>, <>{"Units depend on n."}</>],
            [<>{"Thermal sensitivity"}</>, <>{"β"}</>, <>{"0.02 K⁻¹"}</>, <>{"State fitted temperature range."}</>],
            [<>{"Regularization rate"}</>, <>{"ε"}</>, <>{"10⁻³ s⁻¹"}</>, <>{"Numerical; report sensitivity."}</>],
            [<>{"Density; heat capacity; conductivity"}</>, <>{"ρ; cₚ; k"}</>, <>{"1000 kg/m³; 4000 J/(kg·K); 0.6 W/(m·K)"}</>, <>{"Constant by assumption."}</>],
            [<>{"Half-height; length"}</>, <>{"h; L"}</>, <>{"2 mm; 400 mm"}</>, <>{"Check against entrance length."}</>],
            [<>{"Mean velocity; temperatures"}</>, <>{"U; Tᵢₙ; Tᵂ"}</>, <>{"0.05 m/s; 300 K; 320 K"}</>, <>{"Fix reference scales and ΔT."}</>]
            ]} />

            <SubHeading>{"12.2 Numerical methodology, solver settings and convergence"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Suppose the study used a collocated finite-volume solver with second-order central diffusion, a bounded second-order upwind convection scheme and SIMPLE-type coupling. The manuscript names each, plus the viscosity linearization. The grid study would use three structured, wall-clustered meshes with refinement ratio 2, reporting cell counts [placeholders], first-cell height and growth ratio. Solver settings list under-relaxation factors, linear solvers and tolerances for pressure, momentum and energy, and convergence criteria combining normalized residuals below a stated threshold with a stabilized average Nusselt number over a stated iteration window."}</p>

            <SubHeading>{"12.3 Verification and validation"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Three checks suit this problem (Table 5). For β = 0 the velocity profile should match the closed form above. In the Newtonian limit n = 1 with fully developed constant-wall-temperature conditions, Nu between parallel plates, based on a hydraulic diameter of twice the gap, should approach the classical value of about 7.54, if dissipation is negligible and the channel long enough. A global energy balance should compare the enthalpy flux gained with the integrated wall heat flux."}</p>

            <DataTable caption={"Table 5. Template for a verification and validation record; entries must come from actual computations."} headers={["Check", "Computation", "Report"]} minWidth={680} rows={[
            [<>{"Code verification (β = 0)"}</>, <>{"Numerical versus closed-form profile on each mesh."}</>, <>{"L² and maximum errors, observed order [to be reported]"}</>],
            [<>{"Newtonian limit (n = 1)"}</>, <>{"Fully developed Nu versus classical value."}</>, <>{"Relative difference [to be reported]"}</>],
            [<>{"Grid convergence"}</>, <>{"Average Nu on three meshes."}</>, <>{"Order, extrapolated value, GCI [to be reported]"}</>],
            [<>{"Energy balance"}</>, <>{"Enthalpy flux versus wall heat flux."}</>, <>{"Relative imbalance [to be reported]"}</>],
            [<>{"Sensitivity"}</>, <>{"Vary ε, length, outlet condition."}</>, <>{"Change in Nu [to be reported]"}</>]
            ]} />

            <SubHeading>{"12.4 Data processing, visualization and availability"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Nu(x) would be computed from face-based wall gradients and a mixing-cup temperature integrated on the native mesh, without interpolation or smoothing, and the text says so. One script regenerates each figure from archived results, and the README maps figures to scripts. A sample statement: “Case files, meshes, parameter tables, scripts and the data needed to reproduce Figures 2–5 are archived at Zenodo [DOI to be assigned on release] as release v1.0.0. The environment is specified in environment.yml. Code is released under the MIT license and data under CC BY 4.0.”"}</p>

            <NumberedHeading id="recommendations" num="13">{"Final Recommendations for Researchers"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Treat the reproducibility package as a by-product of the research, not a task for submission week. Create the repository on day one, keep a short notebook of every decision that affects numerical output, write figure scripts while producing the first preliminary results, and put solver and tolerance choices in configuration files instead of memory."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Test the package as a stranger would: ask a colleague to clone the repository on another machine and regenerate a key figure from the README alone. Every place they get stuck is a gap a reviewer would meet too. Disagreement between their numbers and yours is information about tolerance, to be quantified and reported."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Be candid about limits. Some data are proprietary and some simulations are very costly. A paper that says what cannot be shared, provides the settings and reduced data that can be, and states the tolerance within which results should agree is more useful than one that claims completeness without evidence."}{" If a reviewer questions your numerical results, our guide to "}<Int href="/blog/peer-review-response-strategy-tough-reviewers">responding to tough reviewers</Int>{" shows how to answer with evidence and courtesy."}</p>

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
                Reproducibility is one part of a strong submission. Continue with the rest of the Knowledge Library for publishing standards, figures, and responding to reviewers.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog/us-q1-journal-publishing-guide"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Read the US Q1 publishing guide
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
              <li><Link href={SLUG} className="transition hover:text-white">Reproducibility Checklist</Link></li>
              <li><Link href="/blog/us-q1-journal-publishing-guide" className="transition hover:text-white">Publishing in US-Based Q1 Journals</Link></li>
              <li><Link href="/blog/publication-ready-figures-python-matlab" className="transition hover:text-white">Publication-Ready Figures</Link></li>
              <li><Link href="/blog/python-vs-matlab-scientific-computing" className="transition hover:text-white">Python vs MATLAB</Link></li>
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