import type { Metadata } from "next";
import { ServiceSchema } from "@/components/structured-data";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "AI Consulting Services",
  description:
    "AI strategy, machine learning implementation, AI readiness assessment, training, and governance services from Manas AI Consultancy.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/services`,
  },
  openGraph: {
    title: "AI Consulting Services | Manas AI Consultancy",
    description:
      "Expert AI consulting services including strategy, implementation, training, and governance.",
    url: `${SITE_CONFIG.url}/services`,
  },
};

const services = [
  {
    title: "AI Strategy Consulting",
    description:
      "We assess your organization's AI readiness and develop a tailored roadmap for adopting artificial intelligence that aligns with your business goals and delivers measurable ROI.",
    slug: "ai-strategy",
  },
  {
    title: "Machine Learning Implementation",
    description:
      "End-to-end implementation of machine learning solutions — from data pipeline design and model development to deployment and monitoring in production environments.",
    slug: "ml-implementation",
  },
  {
    title: "AI Readiness Assessment",
    description:
      "A comprehensive evaluation of your data infrastructure, team capabilities, and organizational culture to determine where AI can create the most impact for your business.",
    slug: "ai-readiness",
  },
  {
    title: "AI Training & Workshops",
    description:
      "Hands-on workshops and training programs that upskill your team on AI fundamentals, prompt engineering, responsible AI practices, and tool adoption.",
    slug: "training",
  },
  {
    title: "Data Strategy & Architecture",
    description:
      "Design and implement the data foundations required for successful AI initiatives — including data governance, pipeline architecture, and quality frameworks.",
    slug: "data-strategy",
  },
  {
    title: "AI Governance & Ethics",
    description:
      "Develop responsible AI frameworks, bias auditing processes, and compliance policies that ensure your AI systems are transparent, fair, and aligned with regulations.",
    slug: "governance",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Structured data for each service */}
      {services.map((service) => (
        <ServiceSchema
          key={service.slug}
          name={service.title}
          description={service.description}
          url={`${SITE_CONFIG.url}/services#${service.slug}`}
        />
      ))}

      <main className="min-h-screen px-6 py-24 max-w-5xl mx-auto">
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#fafafa] mb-4">
            Our Services
          </h1>
          <p className="text-lg text-[#a1a1aa] max-w-2xl">
            We help businesses navigate the AI landscape with practical,
            results-driven consulting services — from initial strategy through
            production deployment.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="p-6 rounded-lg border border-[#27272a] bg-[#0c0c0f] hover:border-[#a78bfa]/30 transition-colors"
            >
              <h2 className="text-xl font-bold text-[#fafafa] mb-3">
                {service.title}
              </h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[#a78bfa] text-[#09090b] font-semibold hover:bg-[#8b5cf6] transition-colors"
          >
            Discuss Your AI Project
          </a>
        </div>
      </main>
    </>
  );
}
