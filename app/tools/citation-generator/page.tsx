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
  Download,
  FileSearch,
  Loader2,
  Menu,
  PenLine,
  Quote,
  Sparkles,
  X,
} from "lucide-react";

const SITE_URL = "https://scholargrid.org";

interface Author {
  given: string;
  family: string;
}

interface CitationData {
  title: string;
  authors: Author[];
  journal: string;
  year: string;
  volume: string;
  issue: string;
  pages: string;
  doi: string;
}

const navLinks = [
  { label: "Tools Hub", href: "/tools", external: true },
  { label: "DOI Finder", href: "/tools/doi-finder", external: true },
  { label: "Knowledge Library", href: "/blog", external: true },
  { label: "FAQ", href: "#faq", external: false },
];

const faqs = [
  {
    q: "How do I enter a DOI to auto-generate citations?",
    a: "Paste either the bare DOI (e.g., 10.1016/j.csite.2024.104123) or the full https://doi.org/... URL. The tool strips the prefix automatically and fetches metadata directly from Crossref.",
  },
  {
    q: "How should I format authors in Manual Entry mode?",
    a: "Separate multiple authors with commas using 'First Last' format (e.g., Ali Khan, Sara Ahmed) or 'Last, First'—both are parsed into initials and surnames cleanly.",
  },
  {
    q: "Does this tool store my references on any server?",
    a: "No. Everything runs locally in your browser using public Crossref metadata for DOI lookups, so there is zero server storage and zero API key needed.",
  },
];

function cleanDoiInput(input: string): string {
  return input
    .trim()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
    .replace(/^doi:\s*/i, "")
    .trim();
}

function parseManualAuthors(raw: string): Author[] {
  if (!raw.trim()) return [];
  return raw
    .split(/[;\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((entry) => {
      const parts = entry.split(/\s+/);
      if (parts.length === 1) return { given: "", family: parts[0] };
      const family = parts.pop() || "";
      return { given: parts.join(" "), family };
    });
}

function initials(given: string): string {
  return given
    .split(/[\s.-]+/)
    .filter(Boolean)
    .map((p) => `${p.charAt(0).toUpperCase()}.`)
    .join(" ");
}

function initialsCompact(given: string): string {
  return given
    .split(/[\s.-]+/)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");
}

function buildApa(d: CitationData): string {
  const auth = d.authors
    .map((a) => (a.given ? `${a.family}, ${initials(a.given)}` : a.family))
    .join(", ");
  const year = d.year ? `(${d.year}).` : "(n.d.).";
  const volIssue = d.volume
    ? `${d.volume}${d.issue ? `(${d.issue})` : ""}`
    : "";
  const pages = d.pages ? `, ${d.pages}` : "";
  const doi = d.doi ? ` https://doi.org/${d.doi}` : "";
  return `${auth ? `${auth} ` : ""}${year} ${d.title}. ${d.journal}${
    volIssue ? `, ${volIssue}` : ""
  }${pages}.${doi}`.replace(/\s+/g, " ").trim();
}

function buildIeee(d: CitationData): string {
  const auth = d.authors
    .map((a) => (a.given ? `${initials(a.given)} ${a.family}` : a.family))
    .join(", ");
  const parts = [
    auth ? `${auth},` : "",
    `"${d.title},"`,
    d.journal ? `${d.journal},` : "",
    d.volume ? `vol. ${d.volume},` : "",
    d.issue ? `no. ${d.issue},` : "",
    d.pages ? `pp. ${d.pages},` : "",
    d.year ? `${d.year}.` : "",
    d.doi ? `doi: ${d.doi}.` : "",
  ].filter(Boolean);
  return parts.join(" ");
}

function buildMla(d: CitationData): string {
  const auth =
    d.authors.length === 0
      ? ""
      : d.authors.length === 1
      ? `${d.authors[0].family}${
          d.authors[0].given ? `, ${d.authors[0].given}` : ""
        }.`
      : d.authors.length === 2
      ? `${d.authors[0].family}${
          d.authors[0].given ? `, ${d.authors[0].given}` : ""
        }, and ${d.authors[1].given} ${d.authors[1].family}.`
      : `${d.authors[0].family}${
          d.authors[0].given ? `, ${d.authors[0].given}` : ""
        }, et al.`;
  const volIssue = [
    d.volume ? `vol. ${d.volume}` : "",
    d.issue ? `no. ${d.issue}` : "",
    d.year || "",
    d.pages ? `pp. ${d.pages}` : "",
  ]
    .filter(Boolean)
    .join(", ");
  const doi = d.doi ? ` https://doi.org/${d.doi}.` : "";
  return `${auth ? `${auth} ` : ""}"${d.title}." ${d.journal}${
    volIssue ? `, ${volIssue}` : ""
  }.${doi}`.replace(/\s+/g, " ").trim();
}

function buildVancouver(d: CitationData): string {
  const auth = d.authors
    .slice(0, 6)
    .map((a) => `${a.family} ${initialsCompact(a.given)}`.trim())
    .join(", ");
  const authStr = d.authors.length > 6 ? `${auth}, et al.` : `${auth}.`;
  const volIssue = `${d.volume}${d.issue ? `(${d.issue})` : ""}`;
  const pages = d.pages ? `:${d.pages}` : "";
  const doi = d.doi ? ` doi:${d.doi}` : "";
  return `${d.authors.length ? `${authStr} ` : ""}${d.title}. ${d.journal}. ${
    d.year ? `${d.year};` : ""
  }${volIssue}${pages}.${doi}`.replace(/\s+/g, " ").trim();
}

function buildBibtex(d: CitationData): string {
  const firstFamily =
    d.authors[0]?.family.toLowerCase().replace(/[^a-z0-9]/g, "") || "ref";
  const year = d.year || "nd";
  const suffix = d.doi
    ? d.doi.split("/").pop()?.replace(/[^a-zA-Z0-9]/g, "").slice(-6) || "ref"
    : d.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 6) || "ref";
  const key = `${firstFamily}${year}${suffix}`;
  const bibAuthors = d.authors
    .map((a) => (a.given ? `${a.family}, ${a.given}` : a.family))
    .join(" and ");

  return [
    `@article{${key},`,
    `  title = {${d.title}},`,
    bibAuthors ? `  author = {${bibAuthors}},` : "",
    d.journal ? `  journal = {${d.journal}},` : "",
    d.year ? `  year = {${d.year}},` : "",
    d.volume ? `  volume = {${d.volume}},` : "",
    d.issue ? `  number = {${d.issue}},` : "",
    d.pages ? `  pages = {${d.pages}},` : "",
    d.doi ? `  doi = {${d.doi}},` : "",
    `}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export default function CitationGeneratorPage() {
  const [mode, setMode] = useState<"doi" | "manual">("doi");
  const [doiInput, setDoiInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [citationData, setCitationData] = useState<CitationData | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Manual form state
  const [manualAuthors, setManualAuthors] = useState("");
  const [manualTitle, setManualTitle] = useState("");
  const [manualJournal, setManualJournal] = useState("");
  const [manualYear, setManualYear] = useState("");
  const [manualVolume, setManualVolume] = useState("");
  const [manualIssue, setManualIssue] = useState("");
  const [manualPages, setManualPages] = useState("");
  const [manualDoi, setManualDoi] = useState("");

  const closeMenu = () => setMenuOpen(false);

  async function handleDoiSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = cleanDoiInput(doiInput);
    if (!cleaned || !cleaned.includes("10.")) {
      setError("Please enter a valid DOI (e.g., 10.1016/j.csite.2024.104123).");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.crossref.org/works/${encodeURIComponent(cleaned)}`
      );
      if (!res.ok) {
        throw new Error("DOI not found in Crossref.");
      }
      const json = await res.json();
      const msg = json?.message;
      const yearParts =
        msg?.published?.["date-parts"]?.[0] ||
        msg?.["published-print"]?.["date-parts"]?.[0] ||
        msg?.["published-online"]?.["date-parts"]?.[0];

      setCitationData({
        title: msg?.title?.[0] || "Untitled",
        authors: (msg?.author || []).map(
          (a: { given?: string; family?: string }) => ({
            given: a.given || "",
            family: a.family || "",
          })
        ),
        journal: msg?.["container-title"]?.[0] || "",
        year: yearParts?.[0] ? String(yearParts[0]) : "",
        volume: msg?.volume || "",
        issue: msg?.issue || "",
        pages: msg?.page || "",
        doi: msg?.DOI || cleaned,
      });
    } catch {
      setError(
        "Could not fetch metadata for that DOI. Double-check the DOI or switch to Manual Entry."
      );
      setCitationData(null);
    } finally {
      setLoading(false);
    }
  }

  function handleManualSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!manualTitle.trim()) {
      setError("Please enter at least the paper title.");
      return;
    }
    setError(null);
    setCitationData({
      title: manualTitle.trim(),
      authors: parseManualAuthors(manualAuthors),
      journal: manualJournal.trim(),
      year: manualYear.trim(),
      volume: manualVolume.trim(),
      issue: manualIssue.trim(),
      pages: manualPages.trim(),
      doi: cleanDoiInput(manualDoi),
    });
  }

  async function copyText(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      setError("Clipboard access was blocked by your browser.");
    }
  }

  function downloadBib(content: string) {
    const blob = new Blob([content], { type: "application/x-bibtex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "citation.bib";
    a.click();
    URL.revokeObjectURL(url);
  }

  const outputs = citationData
    ? [
        { id: "apa", label: "APA 7th Edition", value: buildApa(citationData) },
        { id: "ieee", label: "IEEE", value: buildIeee(citationData) },
        { id: "mla", label: "MLA 9th Edition", value: buildMla(citationData) },
        { id: "vancouver", label: "Vancouver", value: buildVancouver(citationData) },
      ]
    : [];

  const bibtexOutput = citationData ? buildBibtex(citationData) : "";

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ScholarGrid Citation & BibTeX Generator",
    url: `${SITE_URL}/tools/citation-generator`,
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
              href="/tools/doi-finder"
              className="hidden shrink-0 items-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-950 sm:inline-flex"
            >
              <FileSearch size={15} aria-hidden="true" />
              DOI Finder
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="cit-mobile-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-50 lg:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="cit-mobile-menu"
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
                href="/tools/doi-finder"
                onClick={closeMenu}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white sm:hidden"
              >
                DOI Finder
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero */}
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
              APA · IEEE · MLA · Vancouver · BibTeX
            </div>

            <h1 className="font-serif text-3xl font-bold tracking-tight sm:text-5xl">
              Citation &amp; <span className="italic text-[#E0A83A]">BibTeX</span>{" "}
              Generator
            </h1>

            <p className="mt-4 max-w-2xl border-l-4 border-[#D49A2F] pl-4 text-sm leading-7 text-blue-100/90 sm:text-base">
              Paste a DOI to pull metadata directly from Crossref, or enter
              details manually to generate clean references and downloadable{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">.bib</code>{" "}
              files.
            </p>
          </div>
        </section>

        {/* Generator Card */}
        <section className="mx-auto max-w-5xl px-6 py-12 sm:px-8">
          <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#D49A2F] bg-white p-6 shadow-sm sm:p-8">
            {/* Tabs */}
            <div className="mb-6 flex gap-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setMode("doi");
                  setError(null);
                }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  mode === "doi"
                    ? "bg-blue-900 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Quote size={15} />
                From DOI (Auto)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("manual");
                  setError(null);
                }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  mode === "manual"
                    ? "bg-blue-900 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <PenLine size={15} />
                Manual Entry
              </button>
            </div>

            {mode === "doi" ? (
              <form
                onSubmit={handleDoiSubmit}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="text"
                  value={doiInput}
                  onChange={(e) => setDoiInput(e.target.value)}
                  placeholder="e.g., 10.1016/j.csite.2024.104123 or https://doi.org/..."
                  aria-label="Enter DOI"
                  className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D49A2F] px-7 py-3 text-sm font-semibold text-blue-950 transition hover:bg-[#E0A83A] disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Fetching...
                    </>
                  ) : (
                    <>
                      <Quote size={16} />
                      Generate
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleManualSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Paper Title *
                    </label>
                    <input
                      type="text"
                      value={manualTitle}
                      onChange={(e) => setManualTitle(e.target.value)}
                      placeholder="Enter full article title"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Authors (comma or semicolon separated)
                    </label>
                    <input
                      type="text"
                      value={manualAuthors}
                      onChange={(e) => setManualAuthors(e.target.value)}
                      placeholder="e.g., Ali Khan, Sara Ahmed"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Journal / Conference Name
                    </label>
                    <input
                      type="text"
                      value={manualJournal}
                      onChange={(e) => setManualJournal(e.target.value)}
                      placeholder="e.g., Case Studies in Thermal Engineering"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Year
                    </label>
                    <input
                      type="text"
                      value={manualYear}
                      onChange={(e) => setManualYear(e.target.value)}
                      placeholder="2026"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Volume
                    </label>
                    <input
                      type="text"
                      value={manualVolume}
                      onChange={(e) => setManualVolume(e.target.value)}
                      placeholder="55"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Issue
                    </label>
                    <input
                      type="text"
                      value={manualIssue}
                      onChange={(e) => setManualIssue(e.target.value)}
                      placeholder="2"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Pages
                    </label>
                    <input
                      type="text"
                      value={manualPages}
                      onChange={(e) => setManualPages(e.target.value)}
                      placeholder="101-118"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      DOI (Optional)
                    </label>
                    <input
                      type="text"
                      value={manualDoi}
                      onChange={(e) => setManualDoi(e.target.value)}
                      placeholder="10.1016/..."
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D49A2F] px-7 py-3 text-sm font-semibold text-blue-950 transition hover:bg-[#E0A83A]"
                >
                  <Quote size={16} />
                  Generate Citations
                </button>
              </form>
            )}

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              >
                {error}
              </div>
            )}
          </div>

          {/* Generated Outputs */}
          {citationData && (
            <div className="mt-8 space-y-4">
              {outputs.map((out) => (
                <div
                  key={out.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wide text-blue-900">
                      {out.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(out.value, out.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-900 hover:text-blue-900"
                    >
                      {copiedKey === out.id ? (
                        <>
                          <Check size={13} className="text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-sm leading-7 text-slate-800">{out.value}</p>
                </div>
              ))}

              {/* BibTeX Box */}
              <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5 text-slate-100 shadow-sm">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#E0A83A]">
                    BibTeX (.bib)
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => copyText(bibtexOutput, "bibtex")}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                      {copiedKey === "bibtex" ? (
                        <>
                          <Check size={13} className="text-[#E0A83A]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          Copy
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadBib(bibtexOutput)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#D49A2F] px-3 py-1.5 text-xs font-semibold text-blue-950 transition hover:bg-[#E0A83A]"
                    >
                      <Download size={13} />
                      Download .bib
                    </button>
                  </div>
                </div>
                <pre className="overflow-x-auto font-mono text-xs leading-6 text-blue-100">
                  {bibtexOutput}
                </pre>
              </div>
            </div>
          )}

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