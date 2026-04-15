import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Blog — AI Insights & Thought Leadership",
  description:
    "Insights on AI strategy, machine learning implementation, enterprise AI adoption, and responsible AI from the Manas AI Consultancy team.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/blog`,
  },
  openGraph: {
    title: "AI Insights Blog | Manas AI Consultancy",
    description:
      "Practical insights on AI strategy and implementation for business leaders.",
    url: `${SITE_CONFIG.url}/blog`,
  },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen px-6 py-24 max-w-4xl mx-auto">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#fafafa] mb-4">
          AI Insights
        </h1>
        <p className="text-lg text-[#a1a1aa] max-w-2xl">
          Practical perspectives on AI strategy, implementation, and responsible
          adoption from our consulting team.
        </p>
      </header>

      {/* TODO: Replace with actual blog posts from your CMS */}
      <div className="p-12 rounded-lg border border-[#27272a] bg-[#0c0c0f] text-center">
        <p className="text-[#a1a1aa] mb-4">
          Blog posts coming soon. We are preparing our first articles on AI
          strategy and implementation best practices.
        </p>
        <p className="text-sm text-[#52525b]">
          In the meantime, reach out to us at{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-[#a78bfa] hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
        </p>
      </div>

      {/*
        Blog content strategy (from the SEO guide):
        
        Publish 2-4 articles/month on topics like:
        - "How to assess your organization's AI readiness"
        - "ROI of AI implementation: what to expect in the first year"
        - "Choosing between custom AI models and off-the-shelf solutions"
        - "AI governance frameworks for mid-size enterprises"
        - "Common pitfalls in enterprise AI adoption"
        
        Each article: 1,500-2,500 words, include data points, end with CTA.
        Use <ArticleSchema /> component on each blog post page.
      */}
    </main>
  );
}
