import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="max-w-3xl text-center space-y-8">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-[#fafafa]">
          {SITE_CONFIG.name}
        </h1>
        <p className="text-xl md:text-2xl text-[#a1a1aa] max-w-2xl mx-auto">
          {SITE_CONFIG.description}
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <a
            href="/services"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#a78bfa] text-[#09090b] font-semibold hover:bg-[#8b5cf6] transition-colors focus-visible:ring-2 focus-visible:ring-[#a78bfa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
          >
            Our Services
          </a>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[#27272a] text-[#fafafa] font-semibold hover:bg-[#27272a]/50 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </main>
  );
}
