import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="text-6xl font-bold text-[#fafafa] mb-4">404</h1>
      <p className="text-lg text-[#a1a1aa] mb-8">
        This page could not be found.
      </p>
      <a
        href="/"
        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#a78bfa] text-[#09090b] font-semibold hover:bg-[#8b5cf6] transition-colors"
      >
        Back to Home
      </a>
    </main>
  );
}
