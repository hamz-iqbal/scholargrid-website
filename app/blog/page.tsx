import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Research Knowledge Library | ScholarGrid",
  description:
    "Explore practical academic research guides, manuscript writing advice, literature review strategies, and scholarly publishing resources.",
};

const articles = [
  {
    number: "01",
    category: "Research Writing",
    title: "How to Structure a Q1 Research Paper",
    description:
      "Understand the essential sections of a high-quality research paper, from the introduction and methodology to results, discussion, and conclusion.",
    href: "/blog/q1-research-paper-structure",
  },
  {
    number: "02",
    category: "Academic Publishing",
    title: "Research Paper Formatting Guide",
    description:
      "Learn how to organize and format your manuscript according to academic journal requirements and improve its overall presentation.",
    href: "/blog/formatting-guide",
  },
  {
    number: "03",
    category: "Scholarly Publishing",
    title: "Common Reasons Why Research Papers Get Rejected",
    description:
      "Explore common manuscript rejection reasons and understand how to address weaknesses in research quality, methodology, writing, and presentation.",
    href: "/blog/paper-rejection-reasons",
  },
  {
    number: "04",
    category: "Research Visualization",
    title: "Creating Effective Contour Visualizations in Research",
    description:
      "Discover how well-designed contour plots and scientific visualizations can help communicate research findings clearly and effectively.",
    href: "/blog/contour-visualizations",
  },
  {
    number: "05",
    category: "Literature Review",
    title: "A Practical Guide to Systematic Literature Reviews",
    description:
      "Explore the key stages of a systematic literature review, including research question development, literature searching, screening, and synthesis.",
    href: "/blog/systematic-literature-review-guide",
  },
  {
    number: "06",
    category: "Manuscript Preparation",
    title: "Q1 and Q2 Manuscript Formatting: How to Avoid Common Mistakes",
    description:
      "Learn about common manuscript formatting problems and practical ways to prepare your research paper for journal submission.",
    href: "/blog/q1-q2-manuscript-formatting-avoid-rejection",
  },
  {
    number: "07",
    category: "Journal Selection",
    title:
      "How to Find Fast-Review Q1/Q2 Journals in Engineering & Applied Sciences Without Sacrificing Impact",
    description:
      "Follow a practical workflow to shortlist, verify, and rank fast-review Q1 and Q2 journals, from checking quartiles and real review times to avoiding predatory outlets.",
    href: "/blog/fast-review-q1-q2-journals",
  },
  {
    number: "08",
    category: "AI & Machine Learning",
    title:
      "How Artificial Intelligence Transforms Scientific Research: Applications, Tools, Benefits, and Limitations (2026)",
    description:
      "Explore how AI transforms scientific research through advanced tools, practical applications, key benefits, and ethical limitations for modern scholars.",
    href: "/blog/ai-in-scientific-research",
  },
  {
    number: "09",
    category: "MATLAB vs Python",
    title:
      "Python or MATLAB in 2026? A Comparison for Computational Engineers",
    description:
      "Explore key differences between Python and MATLAB in machine learning, solvers, visualization, and practical engineering applications.",
    href: "/blog/python-vs-matlab-scientific-computing",
  },
  {
    number: "10",
    category: "AI Literature Review Tools",
    title:
      "Top AI Tools for Literature Review in 2026 (Beyond Connected Papers)",
    description:
      "Discover the top AI tools for literature review in 2026 beyond Connected Papers. Automate paper discovery, extract insights, and speed up research.",
    href: "/blog/best-ai-tools-for-literature-review",
  },
  {
    number: "11",
    category: "Research Gap",
    title:
      "Finding the Research Gap: A Practical Guide for Graduate Scholars",
    description:
      "Master literature gap identification with ease. Discover how to analyze existing research, spot methodological limits, and confidently position your MS or PhD thesis topic.",
    href: "/blog/identify-a-real-research-gap",
  },
  {
    number: "12",
    category: "Research Workflow",
    title:
      "Organizing Research Papers & Notes: A Scholar’s Practical Guide",
    description:
      "Master scientific literature organization. Learn how to manage research files, automate citations, and structure reading notes without feeling overwhelmed during your literature review.",
    href: "/blog/organize-research-papers-and-notes",
  },
  {
    number: "13",
    category: "AI in Academic Research",
    title:
      "Beyond ChatGPT: Fix AI Literature Review Rejections in Q1 Journals",
    description:
      "Learn why 80% of AI literature reviews face Q1 journal rejections and master the human-in-the-loop framework to build methodology-rigorous, publish-ready academic syntheses.",
    href: "/blog/ai-literature-review-q1-rejection",
  },
  {
    number: "14",
    category: "AI in research proposals",
    title:
      "How to Use AI in NSF and NIH Grant Proposals: The 2027 Federal Compliance Guide",
    description:
      "A compliance officer's guide to NSF and NIH AI policy for 2027, covering originality rules, data protection, hallucinated citations, and a copy-paste disclosure template.",
    href: "/blog/nsf-nih-ai-research-proposal-compliance-guide-2027",
  },
  {
    number: "15",
    category: "Notion and Excel for research",
    title:
      "How to Build a Literature Review Extraction Matrix in Notion & Excel (Free Template)",
    description:
      "A practical guide to designing and checking a literature review extraction matrix in Notion or Excel, with a free template and tips for accurate extraction.",
    href: "/blog/literature-review-extraction-matrix-notion-excel",
  },
  {
    number: "16",
    category: "AI in Grant Writing",
    title:
      "AI Hallucinations and Data Privacy in Federal Grant Writing",
    description:
      "Explore essential federal research compliance practices for responsible AI use in grant writing, including data privacy, source verification, confidentiality, and research integrity requirements.",
    href: "/blog/us-federal-research-compliance-ai-grant-writing",
  },
  {
    number: "17",
    category: "Academic Publishing",
    title:
      "The PhD Guide to US Q1 Publishing: Reproducibility, Ethics, and AI Disclosure Rules",
    description:
      "Step-by-step roadmap to navigating high-impact US academic journals, meeting strict peer-review criteria, and avoiding desk rejection over AI policy errors.",
    href: "/blog/us-q1-journal-publishing-guide",
  },
  {
    number: "18",
    category: "Pass Desk Review",
    title:
      "How to Structure a Q1 Journal Paper to Pass Desk Review Fast",
    description:
      "Learn how to structure your Q1 journal paper to pass initial desk review without delays. Discover key formatting, abstract, and manuscript layout strategies.",
    href: "/blog/structure-q1-journal-paper-pass-desk-review",
  },
  {
    number: "19",
    category: "Peer Review Strategy",
    title:
      "Peer Review Response Strategy: How to Answer Tough Reviewers Professionally",
    description:
      "Master the art of responding to critical peer review comments without losing your temper. Learn professional, step-by-step strategies to address harsh reviewer feedback and get your manuscript accepted.",
    href: "/blog/peer-review-response-strategy-tough-reviewers",
  },
  {
    number: "20",
    category: "Scientific Visualization",
    title:
      "How to Create Publication-Ready Scientific Figures in Python and MATLAB (DPI, Colorblind Palettes & Font Rules)",
    description:
      "Learn how to export publication-ready figures in Python and MATLAB for top journals covering DPI vs. vector formats, colorblind-safe palettes, font sizing, and clean layout rules.",
    href: "/blog/publication-ready-figures-python-matlab",
  },
  {
    number: "21",
    category: "Numerical Methods",
    title:
      "How to Ensure Reproducibility in Computational and Numerical Research Manuscripts",
    description:
      "Learn how to document equations, algorithms, meshes, solver settings, software environments, datasets, and validation procedures to make computational research transparent, reliable, and reproducible.",
    href: "/blog/reproducibility-checklist-computational-numerical-research",
  },
  {
    number: "22",
    category: "Journal Submission",
    title:
      "How to Write a Compelling Cover Letter for High-Impact Q1 Journals",
    description:
      "Learn how to structure a persuasive cover letter for Q1 journals highlighting novelty, editor fit, reviewer suggestions, and ethical disclosures without fluff.",
    href: "/blog/cover-letter-high-impact-q1-journals",
  },
   {
    number: "23",
    category: "Open Access",
    title:
      "Choosing Between Open Access and Subscription Models in Top Academic Journals",
    description:
      "Compare Open Access and subscription publishing models in top academic journals—covering APC costs, citation impact, funder mandates, and licensing rights to help you decide.",
    href: "/blog/choosing-between-open-access-and-subscription-models",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 text-base font-bold tracking-tight text-slate-950 sm:gap-2.5 sm:text-xl"
          >
            <img
              src="/logo.png"
              alt="ScholarGrid Logo"
              className="h-7 w-auto shrink-0 object-contain sm:h-8"
            />
            <span className="whitespace-nowrap">ScholarGrid</span>
          </Link>

          <nav className="flex shrink-0 items-center gap-3 sm:gap-6">
            <Link
              href="/"
              className="hidden whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-blue-700 md:inline-block"
            >
              Home
            </Link>
            <span className="whitespace-nowrap text-xs font-semibold text-blue-700 sm:text-sm">
              Knowledge Library
            </span>
            <Link
              href="/about-us"
              className="whitespace-nowrap text-xs font-medium text-slate-600 transition hover:text-blue-700 sm:text-sm"
            >
              About Us
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
              <BookOpen size={16} />
              Research Knowledge Library
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Knowledge That
              <span className="block text-blue-300">
                Moves Research Forward.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore practical guides, academic writing resources, research
              strategies, and scholarly publishing insights to support every
              stage of your research journey.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#articles"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Explore Articles
                <ArrowUpRight size={17} />
              </a>

              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
              >
                <ArrowLeft size={16} />
                Back to Homepage
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section
        id="articles"
        className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24"
      >
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-slate-200 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
              Explore Our Resources
            </p>

            <h2 className="font-serif text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Latest Research Articles
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Carefully prepared resources to help researchers improve their
              academic writing, research methods, and publishing practices.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <BookOpen size={18} className="text-blue-600" />
            {articles.length} Articles
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.number}
              className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="text-3xl font-serif font-semibold text-slate-200 transition group-hover:text-blue-200">
                  {article.number}
                </span>

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  {article.category}
                </span>
              </div>

              <h3 className="font-serif text-xl font-semibold leading-snug text-slate-950 transition group-hover:text-blue-700">
                {article.title}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                {article.description}
              </p>

              <div className="mt-7 border-t border-slate-100 pt-5">
                <Link
                  href={article.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition group-hover:gap-3"
                >
                  Read Article
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
            ScholarGrid
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-semibold text-slate-950 sm:text-4xl">
            Supporting Researchers at Every Stage
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-600">
            Return to ScholarGrid to explore research resources and tools
            designed to support your academic work.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Visit ScholarGrid
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-white"
          >
            <img
              src="/logo.png"
              alt="ScholarGrid Logo"
              className="h-7 w-auto object-contain"
            />
            <span>ScholarGrid</span>
          </Link>

          <p className="text-sm text-slate-400">
            © 2026 ScholarGrid. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}