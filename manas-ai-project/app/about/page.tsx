import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Manas AI Consultancy — our mission, expertise, and the team behind our AI consulting services.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
  openGraph: {
    title: "About Manas AI Consultancy",
    description:
      "Meet the team and learn about our mission to help businesses succeed with AI.",
    url: `${SITE_CONFIG.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen px-6 py-24 max-w-4xl mx-auto">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#fafafa] mb-4">
          About Manas AI Consultancy
        </h1>
        <p className="text-lg text-[#a1a1aa] max-w-2xl">
          We are an AI consultancy focused on helping businesses adopt
          artificial intelligence in a practical, responsible, and
          results-driven way.
        </p>
      </header>

      <section className="space-y-12">
        {/* Mission — important for E-E-A-T */}
        <div>
          <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
            Our Mission
          </h2>
          <p className="text-[#a1a1aa] leading-relaxed">
            {/* TODO: Replace with your actual mission statement */}
            We believe every organization deserves access to expert AI guidance.
            Our mission is to demystify artificial intelligence and help
            businesses of all sizes leverage it to solve real problems, improve
            operations, and create competitive advantages.
          </p>
        </div>

        {/* Team — critical for E-E-A-T */}
        <div>
          <h2 className="text-2xl font-bold text-[#fafafa] mb-4">Our Team</h2>
          <p className="text-[#a1a1aa] leading-relaxed mb-8">
            {/* TODO: Replace with your actual team description */}
            Our team brings together deep expertise in machine learning, data
            engineering, and business strategy. We have worked with
            organizations across industries to design and deploy AI solutions
            that deliver measurable impact.
          </p>

          {/* TODO: Add actual team members with photos */}
          {/* Team member cards build trust signals for both users and search engines */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="p-6 rounded-lg border border-[#27272a] bg-[#0c0c0f]">
              <div className="w-16 h-16 rounded-full bg-[#27272a] mb-4" />
              <h3 className="text-lg font-bold text-[#fafafa]">
                {/* TODO: Your name */}
                Founder Name
              </h3>
              <p className="text-sm text-[#a78bfa] mb-2">Founder & Lead Consultant</p>
              <p className="text-sm text-[#a1a1aa] leading-relaxed">
                {/* TODO: Your bio with credentials */}
                Brief biography highlighting relevant experience, education,
                certifications, and notable projects. Link to LinkedIn profile.
              </p>
            </div>

            {/* Add more team members as needed */}
          </div>
        </div>

        {/* Approach */}
        <div>
          <h2 className="text-2xl font-bold text-[#fafafa] mb-4">
            Our Approach
          </h2>
          <p className="text-[#a1a1aa] leading-relaxed">
            {/* TODO: Replace with your actual approach */}
            We start with understanding your business before recommending any
            technology. Every engagement begins with a thorough assessment of
            your goals, data maturity, team capabilities, and existing
            infrastructure. From there, we build a practical roadmap that
            prioritizes quick wins while establishing foundations for long-term
            AI success.
          </p>
        </div>
      </section>
    </main>
  );
}
