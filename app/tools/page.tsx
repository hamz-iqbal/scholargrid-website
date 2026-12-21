"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  ChevronDown,
  FileSearch,
  Quote,
  Sparkles,
  Wrench,
  Menu,
  X,
} from "lucide-react";

const SITE_URL = "https://scholargrid.org";

const navLinks = [
  { label: "Tools", href: "#tools-directory", external: false },
  { label: "How It Works", href: "#how-it-works", external: false },
  { label: "FAQ", href: "#faq", external: false },
  { label: "Knowledge Library", href: "/blog", external: true },
  { label: "About Us", href: "/about-us", external: true },
];

const toolsList = [
  {
    num: "01",
    badge: "Zero API Key",
    title: "DOI Finder",
    description:
      "Search by paper title, author name, or partial reference using the public Crossref index to retrieve verified DOIs and BibTeX entries.",
    href: "/tools/doi-finder",
    icon: FileSearch,
    features: [
      "Title & author lookup",
      "Direct doi.org links",
      "One-click BibTeX export",
    ],
  },
  {
    num: "02",
    badge: "Client-Side",
    title: "Citation & BibTeX Generator",
    description:
      "Convert any DOI into formatted references or enter metadata manually to generate APA 7th, IEEE, MLA 9th, Vancouver, and .bib files.",
    href: "/tools/citation-generator",
    icon: Quote,
    features: [
      "Auto-fetch from DOI",
      "Manual entry mode",
      "Copy & .bib download",
    ],
  },
];

const toolFaqs = [
  {
    q: "Are ScholarGrid research tools really free with no API key?",
    a: "Yes. Metadata lookups run directly in the browser against public scholarly indexes such as Crossref, and formatting runs locally with no sign-up or paid API key required.",
  },
  {
    q: "Should I still verify generated citations before submitting a Q1 manuscript?",
    a: "Always. Automated metadata can occasionally miss issue numbers, accents, or special characters, so double-check author names, years, and journal titles against your journal's style sheet.",
  },
  {
    q: "Can I link directly to these tools from my notes or lab documentation?",
    a: "Yes. Each tool has a dedicated URL (/tools/doi-finder and /tools/citation-generator) that you can bookmark or share with co-authors.",
  },
];

export default function ToolsHubPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const closeMenu = () => setMenuOpen(false);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ScholarGrid Free Research Tools",
    url: `${SITE_URL}/tools`,
    description:
      "Free browser-based academic utilities including DOI Finder and Citation & BibTeX Generator.",
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-slate-800 antialiased selection:bg-blue-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      {/* Navigation (matches landing page) */}
      <nav
        aria-label="Main navigation"
        className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2.5 !outline-none !ring-0 !shadow-none"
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
            <Link
              href="/blog"
              className="hidden shrink-0 items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-950 sm:inline-flex"
            >
              Open the Library
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="tools-mobile-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-50 lg:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="tools-mobile-menu"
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
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-50">
              <Wrench size={15} className="text-[#E0A83A]" aria-hidden="true" />
              Browser-based research utilities
            </p>

            <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Free Academic Tools for{" "}
              <span className="italic text-[#E0A83A]">
                citations and DOIs.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl border-l-4 border-[#D49A2F] pl-5 text-base leading-8 text-blue-100/90 sm:text-lg">
              Fast, client-side utilities built for researchers preparing
              manuscripts—no account wall, no server lock-in, and no API key
              required.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/tools/doi-finder"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D49A2F] px-6 py-3.5 text-sm font-semibold text-blue-950 shadow-md transition hover:bg-[#E0A83A]"
              >
                Launch DOI Finder
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/tools/citation-generator"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Open Citation Generator
              </Link>
            </div>
          </div>
        </section>

        {/* Tools Directory */}
        <section
          id="tools-directory"
          className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8 lg:py-20"
        >
          <div className="mb-10 flex items-start gap-5 sm:gap-7">
            <span
              aria-hidden="true"
              className="font-serif text-5xl font-bold leading-none text-blue-900/15 sm:text-6xl"
            >
              I
            </span>
            <div>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Available Tools
              </h2>
              <span
                aria-hidden="true"
                className="mt-3 block h-1 w-14 rounded-full bg-[#D49A2F]"
              />
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Pick a utility below to look up missing identifiers or format
                references for submission.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {toolsList.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 border-t-[#D49A2F] bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-900/30 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 rounded-full bg-blue-950/5 px-3 py-1 text-xs font-semibold text-blue-900">
                        <Sparkles size={13} className="text-[#D49A2F]" aria-hidden="true" />
                        {tool.badge}
                      </span>
                      <span className="font-serif text-2xl font-bold text-blue-900/25">
                        {tool.num}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-950 text-[#E0A83A]">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-slate-950 group-hover:text-blue-900">
                        {tool.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {tool.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                      {tool.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <CheckCircle
                            size={15}
                            className="shrink-0 text-[#D49A2F]"
                            aria-hidden="true"
                          />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-900">
                    Open {tool.title}
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="border-y border-slate-200 bg-slate-50/70"
        >
          <div className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8">
            <div className="mb-10 flex items-start gap-5 sm:gap-7">
              <span
                aria-hidden="true"
                className="font-serif text-5xl font-bold leading-none text-blue-900/15 sm:text-6xl"
              >
                II
              </span>
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Built for Low Overhead
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-3 block h-1 w-14 rounded-full bg-[#D49A2F]"
                />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="font-serif text-lg font-bold text-blue-950">
                  1. Paste or search
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Start with a DOI, a paper title, or manual bibliographic
                  fields.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="font-serif text-lg font-bold text-blue-950">
                  2. Inspect metadata
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Verify authors, publication year, and journal container details
                  in one view.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="font-serif text-lg font-bold text-blue-950">
                  3. Copy or export
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Grab APA, IEEE, MLA, Vancouver, or BibTeX entries for Overleaf
                  and Word.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="mx-auto max-w-4xl scroll-mt-24 px-6 py-16 sm:px-8"
        >
          <div className="mb-8 flex items-start gap-5">
            <span
              aria-hidden="true"
              className="font-serif text-5xl font-bold leading-none text-blue-900/15"
            >
              III
            </span>
            <div>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-slate-950">
                Tools FAQ
              </h2>
              <span
                aria-hidden="true"
                className="mt-3 block h-1 w-14 rounded-full bg-[#D49A2F]"
              />
            </div>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {toolFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="px-6 py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left font-semibold text-slate-900"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-blue-900 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}