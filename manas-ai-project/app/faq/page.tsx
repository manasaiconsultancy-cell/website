import type { Metadata } from "next";
import { FAQSchema } from "@/components/structured-data";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Common questions about AI consulting, implementation timelines, costs, and how Manas AI Consultancy can help your business.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/faq`,
  },
  openGraph: {
    title: "AI Consulting FAQ | Manas AI Consultancy",
    description:
      "Answers to common questions about AI consulting services.",
    url: `${SITE_CONFIG.url}/faq`,
  },
};

/**
 * FAQ content — structured for both human readers and AI retrieval.
 *
 * These Q&A pairs are used for:
 *  1. The visible FAQ page
 *  2. FAQPage JSON-LD structured data (rich results in Google)
 *  3. AI-generated answer citations (ChatGPT, Perplexity, etc.)
 *
 * Write answers that are:
 *  - Direct and specific (lead with the answer)
 *  - 2-4 sentences each
 *  - Include relevant keywords naturally
 */
const faqs = [
  {
    question: "What does an AI consultancy do?",
    answer:
      "An AI consultancy helps businesses identify opportunities to use artificial intelligence, develops implementation strategies, and provides hands-on support for building and deploying AI solutions. Services typically include AI readiness assessments, strategy development, machine learning implementation, and team training.",
  },
  {
    question: "How long does a typical AI consulting engagement take?",
    answer:
      "Timelines vary based on scope. An AI readiness assessment typically takes 2-4 weeks. A full strategy engagement runs 6-10 weeks. End-to-end AI implementation projects range from 3 to 12 months depending on complexity, data readiness, and organizational factors.",
  },
  {
    question: "How much does AI consulting cost?",
    answer:
      "AI consulting fees depend on the type of engagement. Assessment and strategy projects may range from $10,000 to $50,000. Full implementation projects vary widely based on scope and complexity. We provide detailed proposals with transparent pricing after an initial discovery call.",
  },
  {
    question: "Do we need a large dataset to start using AI?",
    answer:
      "Not necessarily. While traditional machine learning models require significant training data, modern approaches like transfer learning, foundation models, and pre-trained large language models can deliver value with much smaller datasets. We assess your data readiness as part of every engagement.",
  },
  {
    question: "What industries do you work with?",
    answer:
      "We work across industries including financial services, healthcare, manufacturing, retail, technology, and professional services. AI applications exist in virtually every industry — what matters most is having a clear business problem to solve and organizational commitment to the initiative.",
  },
  {
    question: "What is an AI readiness assessment?",
    answer:
      "An AI readiness assessment evaluates your organization's data infrastructure, technology stack, team capabilities, and strategic alignment to determine where AI can create the most business impact. It results in a prioritized roadmap of AI opportunities with estimated timelines and resource requirements.",
  },
  {
    question: "Can you help with AI governance and responsible AI?",
    answer:
      "Yes. We help organizations develop AI governance frameworks that cover model fairness, transparency, accountability, and compliance with emerging regulations. This includes bias auditing, documentation practices, human oversight processes, and risk assessment methodologies.",
  },
  {
    question: "Do you build custom AI models or use off-the-shelf solutions?",
    answer:
      "Both. We recommend the approach that best fits your needs and budget. Many business problems can be solved effectively with existing AI platforms and APIs, while others require custom model development. We always start by evaluating whether existing tools meet your requirements before recommending custom development.",
  },
];

export default function FAQPage() {
  return (
    <>
      {/* FAQ structured data for rich snippets */}
      <FAQSchema questions={faqs} />

      <main className="min-h-screen px-6 py-24 max-w-3xl mx-auto">
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#fafafa] mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-[#a1a1aa]">
            Common questions about our AI consulting services and approach.
          </p>
        </header>

        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <article
              key={index}
              className="border-b border-[#27272a] pb-8 last:border-0"
            >
              <h2 className="text-lg font-bold text-[#fafafa] mb-3">
                {faq.question}
              </h2>
              <p className="text-[#a1a1aa] leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-lg border border-[#27272a] bg-[#0c0c0f] text-center">
          <h2 className="text-xl font-bold text-[#fafafa] mb-2">
            Have another question?
          </h2>
          <p className="text-[#a1a1aa] mb-6">
            We are happy to discuss your specific situation.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#a78bfa] text-[#09090b] font-semibold hover:bg-[#8b5cf6] transition-colors"
          >
            Contact Us
          </a>
        </div>
      </main>
    </>
  );
}
