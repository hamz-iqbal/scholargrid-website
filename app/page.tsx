"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  Cpu,
  CheckCircle,
  ChevronDown,
  BookOpen,
  ArrowRight,
  GraduationCap,
  Layers,
  Sigma,
  PenLine,
  Menu,
  X,
} from "lucide-react";
import { ToolsBar } from "@/components/ToolsBar";

/* ------------------------------------------------------------------
   Visual identity, taken from the ScholarGrid logo

   navy  blue-950 / blue-900   brand colour (same as the article pages)
   gold  #D49A2F (hover #E0A83A) accent from the flask in the logo,
         used for bars, numerals and highlights
   Everything else stays on the site's existing white / slate / blue theme.
------------------------------------------------------------------ */

/* ------------------------------------------------------------------
   Static Content
------------------------------------------------------------------ */

const SITE_URL = "https://scholargrid.org";

const blogPosts = [
  {
    tag: "Paper structure",
    title:
      "The Master Guide to Structuring a Q1 Research Paper from Scratch: A 10-Part Blueprint",
    desc: "How to organize a manuscript section by section, keep the argument logical, and prepare it for a high-impact journal submission.",
    href: "/blog/q1-research-paper-structure",
  },
  {
    tag: "Formatting",
    title:
      "A Step-by-Step Guide to Formatting Engineering Manuscripts for Elsevier & IEEE",
    desc: "Journal templates, section structure, equation formatting, reference styles, and figure resolution requirements.",
    href: "/blog/formatting-guide",
  },
  {
    tag: "Publishing",
    title:
      "Common Reasons Engineering Manuscripts Get Rejected by Journals (And How to Avoid Them)",
    desc: "The usual causes of desk rejection, methodological weaknesses, and presentation problems, with fixes you can apply before submitting.",
    href: "/blog/paper-rejection-reasons",
  },
  {
    tag: "Visualization",
    title:
      "Mastering Contour Plots & 3D Visualizations in Python and MATLAB for Q1 Journals",
    desc: "Build publication-quality contour plots, color maps, and three-dimensional scientific figures.",
    href: "/blog/contour-visualizations",
  },
  {
    tag: "Methodology",
    title:
      "How to Conduct a Systematic Literature Review and Synthesize Prior Work Like a Senior Researcher",
    desc: "Search protocols, PRISMA screening, concept matrices, and evidence synthesis, step by step.",
    href: "/blog/systematic-literature-review-guide",
  },
  {
    tag: "Formatting",
    title:
      "Mastering Q1/Q2 Manuscript Formatting: Common Pitfalls and How to Avoid Rejection",
    desc: "Frequent formatting mistakes, journal requirements, figure quality, and reference management.",
    href: "/blog/q1-q2-manuscript-formatting-avoid-rejection",
  },
  {
    tag: "Journal selection",
    title:
      "How to Find Fast-Review Q1/Q2 Journals in Engineering & Applied Sciences Without Sacrificing Impact",
    desc: "A practical workflow to shortlist, verify, and rank journals by quartile, real review times, and legitimacy.",
    href: "/blog/fast-review-q1-q2-journals",
  },
  {
    tag: "AI & Machine Learning",
    title:
      "Artificial Intelligence in Scientific Research: Applications, Tools, Benefits, and Limitations (2026)",
    desc: "Where AI helps in research, which tools to use, a worked physics-informed neural network example, and the limits and ethics of responsible use.",
    href: "/blog/ai-in-scientific-research",
  },
  {
    tag: "Python vs MATLAB",
    title:
      "Python vs MATLAB for Scientific Computing in 2026: The Ultimate Guide",
    desc: "Compare Python and MATLAB for numerical solvers, visualization, machine learning, and cost to choose the best tool for research.",
    href: "/blog/python-vs-matlab-scientific-computing",
  },
  {
    tag: "AI for Literature Review",
    title:
      "7 Best AI Tools to Automate Literature Review & Paper Discovery in 2026",
    desc: "Streamline your academic literature review with the best AI tools of 2026. Map citation networks, synthesize papers, and write thesis background faster.",
    href: "/blog/best-ai-tools-for-literature-review",
  },
  {
    tag: "Research Gap",
    title:
      "How to Identify a Real Research Gap From Literature (Without Guesswork)",
    desc: "Stop guessing your research topic. Learn a practical, step-by-step framework to identify real literature gaps, structure original research questions, and avoid rejection.",
    href: "/blog/identify-a-real-research-gap",
  },
  {
    tag: "Academic Productivity",
    title: "How to Organize Research Papers and Notes Without Losing Track",
    desc: "Discover a practical workflow for scholars to organize research papers, PDFs, and notes effortlessly using folder hierarchies, reference managers, and literature matrices.",
    href: "/blog/organize-research-papers-and-notes",
  },
  {
    tag: "Literature Review Methodology",
    title:
      "Beyond ChatGPT: Why 80% of AI-Generated Literature Reviews Get Rejected by Q1 Journals (And How to Fix It)",
    desc: "Discover hidden flaws in AI-generated literature reviews causing journal rejections and apply structured synthesis protocols to produce publishable, Q1-standard research papers.",
    href: "/blog/ai-literature-review-q1-rejection",
  },
  {
    tag: "NSF NIH grant compliance",
    title:
      "NSF & NIH Funding Guidelines 2027: How to Use AI in Research Proposals Without Violating Federal Rules",
    desc: "Learn how to use AI in NSF and NIH proposals compliantly: disclosure rules, peer review confidentiality, citation verification, and a ready-to-use audit checklist.",
    href: "/blog/nsf-nih-ai-research-proposal-compliance-guide-2027",
  },
  {
    tag: "literature review matrix",
    title:
      "Literature Review Extraction Matrix: A Step-by-Step Guide for Notion and Excel (Free Template)",
    desc: "Learn how to build a literature review extraction matrix in Notion and Excel, with column design, formulas, common pitfalls, and a free copy-ready template.",
    href: "/blog/literature-review-extraction-matrix-notion-excel",
  },
  {
    tag: "US Federal Research Compliance",
    title:
      "US Federal Research Compliance: AI Risks in Grant Writing",
    desc: "Learn how US federal researchers can prevent AI hallucinations, protect sensitive research data, and maintain compliance when preparing grant proposals using artificial intelligence tools.",
    href: "/blog/us-federal-research-compliance-ai-grant-writing",
  },
  {
    tag: "Research Integrity",
    title:
      "Publishing in US-Based Q1 Journals: Reviewer Expectations, Reproducibility & AI Rules",
    desc: "Master the submission standards of US-based Q1 journals. Learn how to meet peer-reviewer expectations, ensure data reproducibility, and transparently declare AI usage.",
    href: "/blog/us-q1-journal-publishing-guide",
  },
  {
    tag: "Avoid Desk Rejection",
    title:
      "The Q1 Journal Paper Structure That Prevents Desk Rejections",
    desc: "Avoid instant editor rejections. Use this step-by-step manuscript structure guide to speed up peer review at top-tier Q1 journals.",
    href: "/blog/structure-q1-journal-paper-pass-desk-review",
  },
  {
    tag: "Journal Revision Guide",
    title:
      "Peer Review Response Strategy: Answering Tough Reviewers Without Losing Your Temper",
    desc: "A practical guide for researchers on drafting persuasive, respectful rebuttal letters to tough journal reviewers. Avoid common emotional traps and speed up your paper's acceptance process.",
    href: "/blog/peer-review-response-strategy-tough-reviewers",
  },
  {
    tag: "Python & MATLAB Figures",
    title:
      "Publication-Ready Figures in Python and MATLAB: DPI, Colorblind Palettes, and Typography Rules for Top Journals",
    desc: "Avoid figure formatting rejections in high-impact journals with practical Python and MATLAB workflows for high-DPI exports, accessible color maps, and readable typography.",
    href: "/blog/publication-ready-figures-python-matlab",
  },
  {
    tag: "Computational Research",
    title:
      "Reproducibility Checklist for Computational and Numerical Research: A Practical Guide for Researchers",
    desc: "A practical checklist covering mathematical models, numerical methods, computational verification, validation, data management, and transparent reporting to improve reproducibility in computational and numerical research.",
    href: "/blog/reproducibility-checklist-computational-numerical-research",
  },
  {
    tag: "Cover Letters",
    title:
      "Q1 Journal Cover Letter Guide: Pitching Your Manuscript to Editors",
    desc: "A practical guide for researchers submitting to high-impact Q1 journals, covering what editors actually look for in a cover letter and common mistakes to avoid.",
    href: "/blog/cover-letter-high-impact-q1-journals",
  },
  {
    tag: "Publishing Models",
    title:
      "Open Access vs. Subscription Journals: Which Publishing Model Fits Your Research?",
    desc: "Not sure whether to publish Open Access or under a traditional subscription model? This practical guide breaks down costs, visibility, and journal selection strategies for researchers.",
    href: "/blog/choosing-between-open-access-and-subscription-models",
  },
];

const featuredPost = blogPosts[0];
const gridPosts = blogPosts.slice(1);

const startHere = [
  {
    label: "Structure your paper",
    href: "/blog/q1-research-paper-structure",
  },
  {
    label: "Format for Elsevier & IEEE",
    href: "/blog/formatting-guide",
  },
  {
    label: "Avoid desk rejection",
    href: "/blog/paper-rejection-reasons",
  },
];

/* Main navigation links (shared by the desktop bar and the mobile menu) */
const navLinks = [
  { label: "Tools", href: "/tools", external: true },
  { label: "Knowledge Library", href: "#library", external: false },
  { label: "Coverage", href: "#coverage", external: false },
  { label: "Topics", href: "#topics", external: false },
  { label: "FAQ", href: "#faq", external: false },
  { label: "About Us", href: "/about-us", external: true },
];

/* Educational coverage areas (replaces the old "services" list) */
const coverage = [
  {
    icon: PenLine,
    title: "Academic writing",
    description:
      "Guides on structure, argument flow, and clarity for journal articles, theses, and dissertations.",
    scope: [
      "Manuscript organization",
      "Abstract and introduction clarity",
      "How reviewer feedback is typically handled",
    ],
    href: "/blog/q1-research-paper-structure",
    cta: "Read the paper structure guide",
  },
  {
    icon: Sigma,
    title: "LaTeX and journal formatting",
    description:
      "Explanations of template setup, equations, references, and figure requirements for Elsevier, IEEE, and similar publishers.",
    scope: [
      "LaTeX and Word templates",
      "Equation and table formatting",
      "Reference style checks",
    ],
    href: "/blog/formatting-guide",
    cta: "Read the formatting guide",
  },
  {
    icon: Cpu,
    title: "Computational methods",
    description:
      "Tutorials on Python and MATLAB workflows for analysis, numerical modeling, and publication-ready figures.",
    scope: [
      "Contour and 3D plots",
      "Reproducible analysis scripts",
      "Presenting results clearly",
    ],
    href: "/blog/contour-visualizations",
    cta: "Read the visualization guide",
  },
  {
    icon: Layers,
    title: "Literature review and journal selection",
    description:
      "Systematic review methods and a verification workflow for choosing the right Q1/Q2 journal.",
    scope: [
      "PRISMA-style screening",
      "Research gap identification",
      "Quartile and review-time checks",
    ],
    href: "/blog/systematic-literature-review-guide",
    cta: "Read the literature review guide",
  },
];

const stats = [
  { value: String(blogPosts.length), label: "In-depth research guides" },
  { value: "Free", label: "To read, no sign-up" },
];

const publishers = [
  "IEEE",
  "Elsevier",
  "Springer Nature",
  "Wiley",
  "Taylor & Francis",
  "MDPI",
];

const topicLinks = [
  { label: "Research paper structure", href: "/blog/q1-research-paper-structure" },
  { label: "Journal formatting", href: "/blog/formatting-guide" },
  { label: "Manuscript rejection", href: "/blog/paper-rejection-reasons" },
  { label: "Python & MATLAB plots", href: "/blog/contour-visualizations" },
  { label: "Systematic literature review", href: "/blog/systematic-literature-review-guide" },
  { label: "Q1/Q2 formatting pitfalls", href: "/blog/q1-q2-manuscript-formatting-avoid-rejection" },
  { label: "Fast-review journals", href: "/blog/fast-review-q1-q2-journals" },
  { label: "AI tools for literature review", href: "/blog/best-ai-tools-for-literature-review" },
  { label: "AI in scientific research", href: "/blog/ai-in-scientific-research" },
  { label: "Python vs MATLAB", href: "/blog/python-vs-matlab-scientific-computing" },
  { label: "Identify a research gap", href: "/blog/identify-a-real-research-gap" },
  { label: "Organize papers and notes", href: "/blog/organize-research-papers-and-notes" },
  { label: "AI literature review rejection", href: "/blog/ai-literature-review-q1-rejection" },
  { label: "NSF & NIH AI compliance", href: "/blog/nsf-nih-ai-research-proposal-compliance-guide-2027" },
  { label: "Literature review matrix", href: "/blog/literature-review-extraction-matrix-notion-excel" },
  { label: "US federal research compliance", href: "/blog/us-federal-research-compliance-ai-grant-writing" },
  { label: "Publishing in US Q1 journals", href: "/blog/us-q1-journal-publishing-guide" },
  { label: "Pass desk review", href: "/blog/structure-q1-journal-paper-pass-desk-review" },
  { label: "Responding to reviewers", href: "/blog/peer-review-response-strategy-tough-reviewers" },
  { label: "Publication-ready figures", href: "/blog/publication-ready-figures-python-matlab" },
  { label: "Reproducibility checklist", href: "/blog/reproducibility-checklist-computational-numerical-research" },
  { label: "Q1 journal cover letters", href: "/blog/cover-letter-high-impact-q1-journals" },
  { label: "Open access vs subscription", href: "/blog/choosing-between-open-access-and-subscription-models" },
];

/* How the guides are written (replaces the researcher-profile section) */
const editorialPoints = [
  {
    icon: FileText,
    title: "Sourced from published work",
    description:
      "Guides cite journal articles, standards, and official documentation so you can check the original source.",
  },
  {
    icon: CheckCircle,
    title: "Limits stated openly",
    description:
      "Where a claim comes from a vendor, a preprint, or an untested script, the guide says so.",
  },
  {
    icon: BookOpen,
    title: "Corrections welcome",
    description:
      "If you find an error or an out-of-date detail, tell us through the contact page and we will review it.",
  },
];

const faqs = [
  {
    q: "What is ScholarGrid?",
    a: "ScholarGrid is a free educational publication for PhD scholars and researchers. It publishes practical guides on academic writing, LaTeX and journal formatting, computational methods, literature reviews, and scholarly publishing.",
    category: "About",
  },
  {
    q: "Who are the guides written for?",
    a: "PhD candidates, master's students, research associates, and faculty who are preparing manuscripts, theses, or journal submissions. Most guides assume you already have a research result and want to understand how to present and publish it.",
    category: "Audience",
  },
  {
    q: "Do the guides cover Q1 and Q2 journal publishing?",
    a: "Yes. The library covers manuscript structure, journal selection, formatting for Elsevier and IEEE, common causes of rejection, and how to verify that a journal is legitimate before you submit.",
    category: "Publishing",
  },
  {
    q: "Do the guides cover LaTeX and computational work?",
    a: "Yes. The guides explain template setup, equations, references, and figure preparation, and cover Python and MATLAB workflows for contour plots, 3D visualizations, and reproducible analysis.",
    category: "Tools",
  },
  {
    q: "Is there a guide on literature reviews?",
    a: "Yes. The systematic literature review guide walks through search protocols, PRISMA screening, concept matrices, and evidence synthesis. A separate guide compares AI tools for literature review and explains how to verify and report their use.",
    category: "Methodology",
  },
  {
    q: "Do you write, edit, or ghostwrite papers?",
    a: "No. ScholarGrid is an educational resource and does not sell writing, editing, or ghostwriting services. Every guide is free to read, and your research and manuscript remain your own work.",
    category: "Policy",
  },
  {
    q: "How often is new content added?",
    a: "New articles are added periodically. The Knowledge Library always lists the latest guides first.",
    category: "Content",
  },
];

const romanNumerals = ["I", "II", "III", "IV"];

/* ------------------------------------------------------------------
   Reusable Section Heading
------------------------------------------------------------------ */

function SectionHeading({
  title,
  description,
  num,
}: {
  title: string;
  description: string;
  num: string;
}) {
  return (
    <div className="mb-10 flex items-start gap-5 sm:gap-7">
      <span
        aria-hidden="true"
        className="font-serif text-5xl font-bold leading-none text-blue-900/15 sm:text-6xl"
      >
        {num}
      </span>
      <div className="max-w-2xl">
        <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h2>
        <span aria-hidden="true" className="mt-3 block h-1 w-14 rounded-full bg-[#D49A2F]" />
        <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Main Page
------------------------------------------------------------------ */

export default function ScholarGridLandingPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ScholarGrid",
    url: SITE_URL,
    description:
      "Free academic writing, LaTeX, and computational guides for PhD scholars and researchers.",
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-slate-800 antialiased selection:bg-blue-100">
      {/* SEO Structured Data */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* Navigation */}

      <nav
        aria-label="Main navigation"
        className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2.5 !outline-none !ring-0 !shadow-none focus:!outline-none focus-visible:!outline-none focus-visible:!ring-0"
          >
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

          {/* Desktop links */}
          <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
            {navLinks.map((item) =>
              item.external ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="border-b-2 border-transparent py-1 transition hover:border-[#D49A2F] hover:text-blue-900"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="border-b-2 border-transparent py-1 transition hover:border-[#D49A2F] hover:text-blue-900"
                >
                  {item.label}
                </a>
              )
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {/* The call-to-action button moves into the menu on small phones */}
            <Link
  href="/tools"
  className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-blue-900/25 bg-blue-50/60 px-4 py-2.5 text-sm font-semibold text-blue-950 transition hover:border-[#D49A2F] hover:bg-blue-50 md:inline-flex"
>
  Tools
</Link>
            <Link
              href="/blog"
              className="hidden shrink-0 items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:inline-flex"
            >
              Open the Library
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            {/* Mobile menu button (three-line icon) */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 lg:hidden"
            >
              {menuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {menuOpen && (
          <div
            id="mobile-menu"
            className="absolute left-0 right-0 top-full border-t border-slate-200 bg-white px-6 py-4 shadow-md lg:hidden"
          >
            <div className="flex flex-col gap-4 text-sm font-medium text-slate-700">
              {navLinks.map((item) =>
                item.external ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className="transition hover:text-blue-800"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className="transition hover:text-blue-800"
                  >
                    {item.label}
                  </a>
                )
              )}

              <Link
                href="/blog"
                onClick={closeMenu}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-950 sm:hidden"
              >
                Open the Library
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section: same navy gradient as the article headers */}

        <section
          id="about"
          className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white"
        >

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-24">
            {/* Hero Content */}

            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-blue-50">
                <GraduationCap size={16} aria-hidden="true" className="text-[#E0A83A]" />
                Built for PhD scholars and researchers
              </p>

              <h1 className="max-w-2xl font-serif text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                Academic writing, LaTeX, and computational guides for{" "}
                <span className="italic text-[#E0A83A]">
                  getting your research published.
                </span>
              </h1>

              <p className="mt-6 max-w-xl border-l-4 border-[#D49A2F] pl-5 text-base leading-8 text-blue-100/90 sm:text-lg">
                Step-by-step guides on structuring Q1 papers, formatting
                for Elsevier and IEEE, building publication-quality
                figures in Python and MATLAB, and choosing the right
                journal.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D49A2F] px-7 py-4 text-base font-semibold text-blue-950 shadow-md shadow-black/20 transition hover:bg-[#E0A83A] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
                >
                  Browse the Knowledge Library
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <Link
                  href="/blog/q1-research-paper-structure"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-4 text-base font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
                >
                  Read the Q1 paper structure guide
                </Link>
              </div>

              <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm font-medium text-blue-100">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-[#E0A83A]" aria-hidden="true" />
                  Free, practical guides
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-[#E0A83A]" aria-hidden="true" />
                  Sourced from published work
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-[#E0A83A]" aria-hidden="true" />
                  Engineering and applied sciences focus
                </li>
              </ul>
            </div>

            {/* Start Here Panel */}

            <aside
              aria-label="Start here"
              className="rounded-2xl border-t-4 border-[#D49A2F] bg-white p-6 text-slate-800 shadow-2xl shadow-black/25 sm:p-7"
            >
              <h2 className="font-serif text-2xl font-bold text-slate-950">
                Start here
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                The three guides readers open first. Pick the stage you
                are at.
              </p>

              <ol className="mt-5 divide-y divide-slate-100">
                {startHere.map((item, index) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-4 py-4 text-base font-semibold text-slate-900 transition hover:text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <span
                        aria-hidden="true"
                        className="font-serif text-2xl font-bold text-[#D49A2F]"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{item.label}</span>
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                        className="shrink-0 text-blue-800 transition group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ol>

              <Link
                href="/blog"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-blue-900 hover:underline"
              >
                See all {blogPosts.length} guides
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </section>

        {/* Trust Strip */}

        <section
          aria-label="Library overview"
          className="border-b border-slate-200 bg-white"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200">
            {stats.map((stat) => (
              <div key={stat.label} className="px-3 py-7 text-center sm:py-9">
                <div className="font-serif text-4xl font-bold tracking-tight text-blue-900 sm:text-5xl">
                  {stat.value}
                </div>
                <span aria-hidden="true" className="mx-auto mt-2 block h-0.5 w-8 rounded-full bg-[#D49A2F]" />
                <p className="mt-2 text-xs font-medium text-slate-600 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 bg-slate-50/80 py-4">
            <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 text-xs font-semibold text-slate-500 sm:text-sm">
              <span className="font-medium text-slate-500">
                Guides cover submission rules for:
              </span>
              {publishers.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </p>
          </div>
        </section>

        {/* Knowledge Library (Featured Insights) */}

        <section
          id="library"
          className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8 lg:py-20"
        >
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Knowledge Library
              </h2>
              <span aria-hidden="true" className="mt-3 block h-1 w-14 rounded-full bg-[#D49A2F]" />
              <p className="mt-4 text-base leading-7 text-slate-600">
                Practical guides for every stage between a finished
                result and an accepted paper.
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-900 hover:underline"
            >
              View all articles
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Featured guide */}

          <Link
            href={featuredPost.href}
            className="group relative mb-8 grid overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 p-7 text-white transition hover:shadow-xl hover:shadow-blue-900/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:p-10 md:grid-cols-[1.4fr_1fr] md:items-center"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 right-4 select-none font-serif text-[9rem] font-bold leading-none text-white/[0.06] sm:text-[13rem]"
            >
              01
            </span>

            <div className="relative">
              <span className="inline-block rounded-full border border-[#D49A2F]/60 bg-[#D49A2F]/15 px-3 py-1 text-xs font-semibold text-[#F0C46A]">
                Featured guide · {featuredPost.tag}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-bold leading-snug sm:text-3xl">
                {featuredPost.title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-blue-100/90">
                {featuredPost.desc}
              </p>
            </div>

            <div className="relative mt-6 md:mt-0 md:justify-self-end">
              <span className="inline-flex items-center gap-2 rounded-lg bg-[#D49A2F] px-6 py-3.5 text-sm font-bold text-blue-950 transition group-hover:bg-[#E0A83A]">
                Read the guide
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>

          {/* Remaining guides */}

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post, index) => (
              <article key={post.href}>
                <Link
                  href={post.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-lg hover:shadow-slate-200/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#D49A2F] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-900">
                      {post.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-serif text-2xl font-bold leading-none text-slate-200 transition group-hover:text-[#D49A2F]"
                    >
                      {String(index + 2).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-900">
                    {post.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                    {post.desc}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-bold text-blue-900 transition group-hover:gap-3">
                    Read article
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Explore all articles
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Coverage (educational topics, not services) */}

        <section
          id="coverage"
          className="scroll-mt-24 border-y border-slate-200 bg-slate-50 py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <SectionHeading
              num="02"
              title="What the library covers"
              description="Four subject areas for researchers who are writing, formatting, analyzing, and submitting. Each one links to the guide that explains the method."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {coverage.map((area, index) => {
                const Icon = area.icon;

                return (
                  <article
                    key={area.title}
                    className="flex flex-col rounded-xl border border-slate-200 border-t-4 border-t-[#D49A2F] bg-white p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-900 text-[#E0A83A]">
                          <Icon size={22} aria-hidden="true" />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-slate-900">
                          {area.title}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-serif text-3xl font-bold italic text-blue-900/15"
                      >
                        {romanNumerals[index]}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {area.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      {area.scope.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle
                            size={16}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-blue-800"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={area.href}
                      className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-blue-900 hover:underline"
                    >
                      {area.cta}
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Topics */}

        <section
          id="topics"
          className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8 lg:py-20"
        >
          <SectionHeading
            num="03"
            title="Find a guide by topic"
            description="Know what you are stuck on? Jump straight to the article."
          />

          <ul className="flex flex-wrap gap-3">
            {topicLinks.map((topic) => (
              <li key={topic.href}>
                <Link
                  href={topic.href}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:border-[#D49A2F] hover:bg-blue-50 hover:text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <BookOpen
                    size={15}
                    aria-hidden="true"
                    className="text-blue-800"
                  />
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* How the guides are written */}

        <section
          id="editorial"
          className="scroll-mt-24 border-y border-slate-200 bg-slate-50 py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <SectionHeading
              num="04"
              title="How the guides are written"
              description="Every guide is meant to be checked, not just read. Here is what to expect from the library."
            />

            <ul className="grid gap-5 md:grid-cols-3">
              {editorialPoints.map((point) => {
                const Icon = point.icon;

                return (
                  <li
                    key={point.title}
                    className="rounded-xl border border-slate-200 border-t-4 border-t-[#D49A2F] bg-white p-6"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-900 text-[#E0A83A]">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-slate-900">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {point.description}
                    </p>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 text-sm leading-7 text-slate-600">
              The guides are written by Hamza Iqbal and Maryam Jawaid, working
              researchers in artificial intelligence and data analysis.{" "}
              <Link
                href="/about-us"
                className="inline-flex items-center gap-1.5 font-bold text-blue-900 hover:underline"
              >
                Meet the team
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ */}

        <section
          id="faq"
          className="mx-auto max-w-4xl scroll-mt-24 px-6 py-16 sm:px-8 lg:py-20"
        >
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Frequently asked questions
            </h2>
            <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-14 rounded-full bg-[#D49A2F]" />

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
              Quick answers about ScholarGrid and what you will find in
              the library.
            </p>
          </div>

          <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              const panelId = `faq-panel-${index}`;

              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 sm:px-7"
                  >
                    <span className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="hidden pt-0.5 font-serif text-xl font-bold leading-none text-[#D49A2F] sm:block"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                        <span className="w-fit rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                          {faq.category}
                        </span>
                        <span className="text-sm font-semibold leading-6 text-slate-900 sm:text-base">
                          {faq.q}
                        </span>
                      </span>
                    </span>

                    <ChevronDown
                      size={19}
                      aria-hidden="true"
                      className={`shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-blue-900" : ""
                      }`}
                    />
                  </button>

                  {/* Always rendered in the HTML (hidden when closed) so crawlers can read every answer */}
                  <div
                    id={panelId}
                    role="region"
                    hidden={!isOpen}
                    className="bg-slate-50 px-5 pb-6 pt-1 text-sm leading-7 text-slate-600 sm:px-7 sm:pl-[4.25rem]"
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA */}

        <section className="relative overflow-hidden border-y border-slate-200 bg-blue-950">

          <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 text-center sm:px-8 md:flex-row md:text-left">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                Ready to get your paper submission-ready?
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
                Start with the Q1 paper structure guide, then move on to
                formatting and journal selection.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/blog/q1-research-paper-structure"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#D49A2F] px-6 py-3.5 text-sm font-bold text-blue-950 transition hover:bg-[#E0A83A] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
              >
                Read the first guide
                <ArrowRight size={17} aria-hidden="true" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-blue-300/50 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
              >
                Visit the Knowledge Library
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}