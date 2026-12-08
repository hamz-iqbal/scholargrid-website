import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold mb-2">Page Not Found</h1>
      <p className="text-sm text-gray-600 mb-6">
        The page you are looking for may have moved or does not exist.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="px-4 py-2 rounded bg-slate-900 text-white text-sm"
        >
          Go Home
        </Link>
        <Link
          href="/blog"
          className="px-4 py-2 rounded border border-slate-300 text-sm"
        >
          Browse Research Guides
        </Link>
      </div>
    </main>
  );
}