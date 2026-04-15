import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Case Studies — AI Success Stories",
  description:
    "Real-world examples of how Manas AI Consultancy has helped businesses adopt AI to improve operations, reduce costs, and drive growth.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/case-studies`,
  },
  openGraph: {
    title: "AI Consulting Case Studies | Manas AI Consultancy",
    description:
      "See how our clients have achieved measurable results with AI.",
    url: `${SITE_CONFIG.url}/case-studies`,
  },
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen px-6 py-24 max-w-4xl mx-auto">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#fafafa] mb-4">
          Case Studies
        </h1>
        <p className="text-lg text-[#a1a1aa] max-w-2xl">
          Real-world examples of AI strategy and implementation projects
          delivered by our team.
        </p>
      </header>

      {/* TODO: Replace with actual case studies */}
      <div className="p-12 rounded-lg border border-[#27272a] bg-[#0c0c0f] text-center">
        <p className="text-[#a1a1aa] mb-4">
          Case studies coming soon. We are documenting results from our
          recent client engagements.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#a78bfa] text-[#09090b] font-semibold hover:bg-[#8b5cf6] transition-colors"
        >
          Discuss Your Project
        </a>
      </div>

      {/*
        Case study best practices for SEO:
        
        Each case study should include:
        - Client industry (no need to name the client)
        - Problem / challenge
        - Solution implemented
        - Measurable results (%, $, time saved)
        - Technologies used
        
        This builds E-E-A-T (Experience, Expertise, Authoritativeness, Trust)
        and gives AI systems concrete data to cite.
      */}
    </main>
  );
}
