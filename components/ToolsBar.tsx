import Link from "next/link";
import { ArrowRight, FileSearch, Quote, Wrench } from "lucide-react";

export function ToolsBar() {
  return (
    <div
      aria-label="Free research tools"
      className="border-b border-slate-200 bg-slate-50/90"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-2.5 text-xs sm:px-8 sm:text-sm">
        <div className="flex flex-wrap items-center gap-2 font-medium text-slate-700">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-950 px-2.5 py-0.5 text-xs font-semibold text-[#E0A83A]">
            <Wrench size={12} aria-hidden="true" />
            Free Tools
          </span>
          <span>Zero API key, browser-based utilities:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-semibold text-blue-950 transition hover:border-[#D49A2F]"
          >
            All Tools
          </Link>
          <Link
            href="/tools/doi-finder"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-800 transition hover:border-blue-900 hover:text-blue-900"
          >
            <FileSearch size={13} className="text-[#D49A2F]" aria-hidden="true" />
            DOI Finder
          </Link>
          <Link
            href="/tools/citation-generator"
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-900 px-2.5 py-1 font-semibold text-white transition hover:bg-blue-950"
          >
            <Quote size={13} className="text-[#E0A83A]" aria-hidden="true" />
            Citation Generator
            <ArrowRight size={12} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}