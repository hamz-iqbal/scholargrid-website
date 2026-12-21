"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  FileSearch,
  Loader2,
  Menu,
  Quote,
  Search,
  Sparkles,
  X,
} from "lucide-react";

const SITE_URL = "https://scholargrid.org";

interface CrossrefAuthor {
  given?: string;
  family?: string;
}

interface CrossrefItem {
  DOI: string;
  title?: string[];
  author?: CrossrefAuthor[];
  "container-title"?: string[];
  published?: { "date-parts"?: number[][] };
  "published-print"?: { "date-parts"?: number[][] };
  "published-online"?: { "date-parts"?: number[][] };
  volume?: string;
  issue?: string;
  page?: string;
  type?: string;
}

const navLinks = [
  { label: "Tools Hub", href: "/tools", external: true },
  { label: "Citation Generator", href: "/tools/citation-generator", external: true },
  { label: "Knowledge Library", href: "/blog", external: true },
  { label: "FAQ", href: "#faq", external: false },
];

const faqs = [
  {
    q: "How does the ScholarGrid DOI Finder work without an API key?",
    a: "It queries the public Crossref REST API directly from your browser using a polite mailto parameter. No account, paid tier, or backend secret key is needed.",
  },
  {
    q: "Can I search by partial title, author name, or conference paper?",
    a: "Yes. Enter a paper title, key phrase, or author surname. Adding a year or journal abbreviation often narrows results to the exact match.",
  },
  {
    q: "How is the BibTeX key generated?",
    a: "It builds a clean client-side key from the first author's family name, publication year, and DOI suffix so you can paste straight into Overleaf or JabRef.",
  },
];

function getYear(item: CrossrefItem): string {
  const parts =
    item.published?.["date-parts"]?.[0] ||
    item["published-print"]?.["date-parts"]?.[0] ||
    item["published-online"]?.["date-parts"]?.[0];
  return parts?.[0] ? String(parts[0]) : "";
}

function formatAuthors(authors?: CrossrefAuthor[]): string {
  if (!authors || authors.length === 0) return "Unknown authors";
  const formatted = authors.slice(0, 5).map((a) => {
    if (a.family && a.given) return `${a.family}, ${a.given.charAt(0)}.`;
    return a.family || a.given || "";
  });
  return authors.length > 5 ? `${formatted.join("; ")} et al.` : formatted.join("; ");
}

function buildBibtex(item: CrossrefItem): string {
  const firstFamily =
    item.author?.[0]?.family?.toLowerCase().replace(/[^a-z0-9]/g, "") || "ref";
  const year = getYear(item) || "nd";
  const suffix = item.DOI.split("/").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "doi";
  const key = `${firstFamily}${year}${suffix.slice(-6)}`;

  const title = (item.title?.[0] || "Untitled").replace(/[{}]/g, "");
  const journal = (item["container-title"]?.[0] || "").replace(/[{}]/g, "");
  const bibAuthors = (item.author || [])
    .map((a) => (a.family && a.given ? `${a.family}, ${a.given}` : a.family || a.given || ""))
    .filter(Boolean)
    .join(" and ");

  const entryType = item.type === "proceedings-article" ? "inproceedings" : "article";
  const lines = [
    `@${entryType}{${key},`,
    `  title = {${title}},`,
    bibAuthors ? `  author = {${bibAuthors}},` : "",
    journal
      ? `  ${entryType === "inproceedings" ? "booktitle" : "journal"} = {${journal}},`
      : "",
    year !== "nd" ? `  year = {${year}},` : "",
    item.volume ? `  volume = {${item.volume}},` : "",
    item.issue ? `  number = {${item.issue}},` : "",
    item.page ? `  pages = {${item.page}},` : "",
    `  doi = {${item.DOI}},`,
    `}`,
  ].filter(Boolean);

  return lines.join("\n");
}

export default function DoiFinderPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CrossrefItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const closeMenu = () => setMenuOpen(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setError("Please enter a paper title, author name, or reference.");
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const url = `https://api.crossref.org/works?query.bibliographic=${encodeURIComponent(
        trimmed
      )}&rows=8&mailto=contact@scholargrid.org`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Crossref responded with status ${res.status}`);
      }
      const data = await res.json();
      const items: CrossrefItem[] = data?.message?.items || [];
      setResults(items.filter((it) => Boolean(it.DOI)));
    } catch {
      setError(
        "Unable to reach Crossref right now. Check your connection and try again."
      );
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  async function copyText(text: string, id: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setError("Clipboard access was blocked by your browser.");
    }
  }

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ScholarGrid DOI Finder",
    url: `${SITE_URL}/tools/doi-finder`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-slate-800 antialiased selection:bg-blue-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Sticky Navigation */}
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
              href="/tools/citation-generator"
              className="hidden shrink-0 items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-950 sm:inline-flex"
            >
              <Quote size={15} aria-hidden="true" />
              Citation Generator
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="doi-mobile-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-50 lg:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="doi-mobile-menu"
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
                href="/tools/citation-generator"
                onClick={closeMenu}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white sm:hidden"
              >
                Citation Generator
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero & Search Bar */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
          <div className="mx-auto max-w-5xl px-6 py-14 sm:px-8 lg:py-16">
            <Link
              href="/tools"
              className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-blue-100/90 transition hover:text-[#E0A83A]"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to all tools
            </Link>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-blue-50">
              <Sparkles size={13} className="text-[#E0A83A]" aria-hidden="true" />
              Crossref Public Index · Zero API Key
            </div>

            <h1 className="font-serif text-3xl font-bold tracking-tight sm:text-5xl">
              DOI <span className="italic text-[#E0A83A]">Finder</span>
            </h1>

            <p className="mt-4 max-w-2xl border-l-4 border-[#D49A2F] pl-4 text-sm leading-7 text-blue-100/90 sm:text-base">
              Paste a paper title, author name, or partial reference to retrieve
              verified DOIs and copy-ready BibTeX entries.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-7 flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g., Eyring Powell nanofluid heat transfer Crossref"
                  aria-label="Paper title, author, or reference"
                  className="w-full rounded-xl border border-white/20 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E0A83A]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D49A2F] px-7 py-3.5 text-sm font-semibold text-blue-950 shadow-md transition hover:bg-[#E0A83A] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                    Searching...
                  </>
                ) : (
                  <>
                    <FileSearch size={17} aria-hidden="true" />
                    Find DOI
                  </>
                )}
              </button>
            </form>
          </div>
        </section>

        {/* Results */}
        <section className="mx-auto max-w-5xl px-6 py-12 sm:px-8">
          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800"
            >
              {error}
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/60 py-14 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-900" />
              <p className="mt-3 text-sm font-medium text-slate-600">
                Querying Crossref metadata records...
              </p>
            </div>
          )}

          {!loading && hasSearched && results.length === 0 && !error && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-10 text-center">
              <p className="font-serif text-xl font-bold text-slate-900">
                No matching DOIs found
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try fewer keywords or include the first author&apos;s surname.
              </p>
            </div>
          )}

          {!loading && results.length > 0 && (
            <div className="space-y-4">
              <p className="text-sm font-semibold text-slate-500">
                Showing {results.length} matching records
              </p>

              {results.map((item) => {
                const title = item.title?.[0] || "Untitled record";
                const journal = item["container-title"]?.[0];
                const year = getYear(item);
                const bibtex = buildBibtex(item);
                const doiKey = `doi-${item.DOI}`;
                const bibKey = `bib-${item.DOI}`;

                return (
                  <article
                    key={item.DOI}
                    className="rounded-2xl border border-slate-200 border-l-4 border-l-[#D49A2F] bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={`https://doi.org/${item.DOI}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-blue-950/5 px-3 py-1 text-xs font-semibold text-blue-900 hover:bg-blue-950/10"
                      >
                        doi.org/{item.DOI}
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                      {year && (
                        <span className="text-xs font-semibold text-slate-500">
                          {year}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 font-serif text-xl font-bold text-slate-950">
                      {title}
                    </h2>

                    <p className="mt-1.5 text-sm text-slate-600">
                      {formatAuthors(item.author)}
                    </p>

                    {(journal || item.volume || item.page) && (
                      <p className="mt-1 text-xs text-slate-500">
                        {journal && <span className="italic">{journal}</span>}
                        {item.volume ? ` · Vol. ${item.volume}` : ""}
                        {item.issue ? `(${item.issue})` : ""}
                        {item.page ? ` · pp. ${item.page}` : ""}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => copyText(item.DOI, doiKey)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-900 hover:text-blue-900"
                      >
                        {copiedId === doiKey ? (
                          <>
                            <Check size={14} className="text-emerald-600" />
                            Copied DOI
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            Copy DOI
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => copyText(bibtex, bibKey)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-950"
                      >
                        {copiedId === bibKey ? (
                          <>
                            <Check size={14} className="text-[#E0A83A]" />
                            Copied BibTeX
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            Copy BibTeX
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Usage Note */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
            <h2 className="font-serif text-xl font-bold text-slate-950">
              How to use this DOI Finder
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Start with the full manuscript title from a reference list. Once you
              confirm the matching journal and year, copy the DOI directly or
              jump to the{" "}
              <Link
                href="/tools/citation-generator"
                className="font-semibold text-blue-900 underline"
              >
                Citation &amp; BibTeX Generator
              </Link>{" "}
              to format APA, IEEE, MLA, or Vancouver entries.
            </p>
          </div>

          {/* FAQ */}
          <div id="faq" className="mt-12 scroll-mt-24">
            <h2 className="font-serif text-2xl font-bold text-slate-950">
              Frequently Asked Questions
            </h2>
            <span className="mt-2 block h-1 w-12 rounded-full bg-[#D49A2F]" />

            <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 sm:text-base"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-blue-900 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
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
          </div>
        </section>
      </main>
    </div>
  );
}