import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, ExternalLink } from "lucide-react";

const SITE_URL = "https://scholargrid.org";

export const metadata: Metadata = {
  title: "About Us: The ScholarGrid Research Team | ScholarGrid",
  description:
    "Meet Hamza Iqbal and Maryam Jawaid, the researchers behind ScholarGrid, and learn how our guides are written and checked.",
  alternates: { canonical: `${SITE_URL}/about-us` },
  openGraph: {
    title: "About the ScholarGrid Research Team",
    description:
      "Meet the researchers behind ScholarGrid and learn how our guides are written and checked.",
    url: `${SITE_URL}/about-us`,
    siteName: "ScholarGrid",
    type: "website",
  },
};

/* ------------------------------------------------------------------
   Content
------------------------------------------------------------------ */

type LinkItem = { label: string; href: string };

type Member = {
  name: string;
  initials: string;
  role: string;
  bio: string;
  expertise: string[];
  links: LinkItem[];
};

const team: Member[] = [
  {
    name: "Hamza Iqbal",
    initials: "HI",
    role: "Researcher and founder",
    bio: "Hamza works in artificial intelligence, data analysis, machine learning, deep learning and neural networks. He has published 20+ peer-reviewed journal articles and writes ScholarGrid's guides on AI in research, scientific computing and journal publishing.",
    expertise: [
      "Artificial intelligence",
      "Data analysis",
      "Machine learning",
      "Deep learning",
      "Neural networks",
    ],
    links: [
      {
        label: "Google Scholar",
        href: "https://scholar.google.com/citations?hl=en&user=-VGaDnoAAAAJ",
      },
      {
        label: "ResearchGate",
        href: "https://www.researchgate.net/profile/Hamza-Iqbal-19",
      },
    ],
  },
  {
    name: "Maryam Jawaid",
    initials: "MJ",
    role: "Researcher and manuscript specialist",
    bio: "Maryam works in artificial intelligence, data analysis, machine learning, deep learning and neural networks. She has published 20+ peer-reviewed journal articles and specializes in manuscript writing, journal formatting and editing, which shapes ScholarGrid's guides on paper structure and submission.",
    expertise: [
      "Manuscript writing",
      "Journal formatting",
      "Editing",
      "Machine learning",
      "Data analysis",
    ],
    links: [
      {
        label: "Google Scholar",
        href: "https://scholar.google.com/citations?user=E-sIDZIAAAAJ&hl=en",
      },
      {
        label: "ResearchGate",
        href: "https://www.researchgate.net/profile/Maryam-Jawaid-2",
      },
    ],
  },
];

const principles = [
  {
    title: "Sourced from published work",
    description:
      "Guides cite journal articles, standards and official documentation so you can check the original source.",
  },
  {
    title: "Limits stated openly",
    description:
      "Where a claim comes from a vendor, a preprint or an untested script, the guide says so.",
  },
  {
    title: "Written from experience",
    description:
      "The guides draw on our own experience of writing, formatting and submitting manuscripts.",
  },
];

/* ------------------------------------------------------------------
   Page
------------------------------------------------------------------ */

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About the ScholarGrid Research Team",
    url: `${SITE_URL}/about-us`,
    mainEntity: {
      "@type": "Organization",
      name: "ScholarGrid",
      url: SITE_URL,
      member: team.map((m) => ({
        "@type": "Person",
        name: m.name,
        jobTitle: m.role,
        sameAs: m.links.map((l) => l.href),
      })),
    },
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-slate-800 antialiased selection:bg-blue-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* Navigation */}

      <nav
        aria-label="Main navigation"
        className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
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

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
            <Link href="/blog" className="transition hover:text-blue-800">
              Knowledge Library
            </Link>
            <Link
              href="/about-us"
              aria-current="page"
              className="font-semibold text-blue-900"
            >
              About Us
            </Link>
            <Link href="/contact" className="transition hover:text-blue-800">
              Contact
            </Link>
          </div>

          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:px-5 sm:text-sm"
          >
            Open the Library
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </nav>

      <main>
        {/* Header */}

        <section className="border-b border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50/60">
          <div className="mx-auto max-w-4xl px-6 py-14 sm:px-8 sm:py-20">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-900 hover:underline">
                Home
              </Link>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span className="text-slate-700">About Us</span>
            </nav>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl">
              About Us
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              ScholarGrid is a free educational publication for researchers.
              It publishes practical guides on academic writing, journal
              formatting, scientific computing, literature reviews and
              research compliance. The guides are written by working
              researchers who have gone through the submission and peer-review
              process themselves.
            </p>
          </div>
        </section>

        {/* Team */}

        <section
          id="team"
          className="mx-auto max-w-5xl scroll-mt-24 px-6 py-16 sm:px-8 lg:py-20"
        >
          <div className="mb-10 max-w-2xl">
            <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Our team
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The researchers who write and review every guide in the
              library. Each profile links to published work you can check.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {team.map((member) => (
              <article
                key={member.name}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-900 font-serif text-lg font-bold text-white"
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-blue-900">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  {member.bio}
                </p>

                <ul
                  aria-label={`${member.name} areas of expertise`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {member.expertise.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-900"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                  {member.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-800 hover:text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      {link.label}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How guides are written */}

        <section
          id="method"
          className="scroll-mt-24 border-y border-slate-200 bg-slate-50 py-16 lg:py-20"
        >
          <div className="mx-auto grid max-w-5xl gap-10 px-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                How our guides are written
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Our team chooses the topics and angles, and draws on our own
                experience of writing, formatting and submitting manuscripts.
                We may use AI tools to help draft and edit. Every fact,
                policy statement, code example and citation is checked by the
                team against primary sources before publication.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600">
                Our guides are educational and are not legal, medical or
                financial advice. Sponsor and journal policies change, so
                confirm current requirements with the official source before
                you submit.
              </p>
            </div>

            <ul className="space-y-4">
              {principles.map((item) => (
                <li
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle
                      size={20}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-blue-900"
                    />
                    <div>
                      <h3 className="font-serif text-lg font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Corrections and contact */}

        <section className="bg-blue-950">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-6 py-12 text-center sm:px-8 md:flex-row md:text-left">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                Found an error or an out-of-date detail?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
                Tell us through the contact page and we will review it.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-blue-950 transition hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
              >
                Contact us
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