import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FAQSchema } from "@/components/structured-data"
import { PageLayout } from "@/components/page-layout"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Common questions about AI automation for local businesses — timelines, pricing, what we build, and how the process works.",
  alternates: { canonical: `${SITE_CONFIG.url}/faq` },
  openGraph: {
    title: "AI Automation FAQ | Manas AI Consulting",
    description: "Answers to common questions about our AI automation services.",
    url: `${SITE_CONFIG.url}/faq`,
  },
}

const faqs = [
  {
    question: "What kinds of businesses do you work with?",
    answer:
      "We focus on local and regional small businesses — real estate agencies, med-spas, home services companies, professional service firms, and retail. If your team is spending hours on repetitive work that doesn't require your expertise, we can probably help.",
  },
  {
    question: "How long does an engagement take?",
    answer:
      "Most engagements run 2–4 weeks from audit to deployment. The Launchpad Audit takes 1–2 days. We deliver a Blueprint in 3–5 days. Deployment and training typically takes 2–4 weeks depending on complexity.",
  },
  {
    question: "How much does it cost?",
    answer:
      "All engagements are flat-fee — no hourly billing, no surprises. Project fees vary based on scope, but most of our engagements run between $4,000 and $12,000 all-in. We provide a specific quote in the Blueprint phase before you commit to any build work.",
  },
  {
    question: "How quickly will I see ROI?",
    answer:
      "Most clients see full ROI within 60 days. The math is simple: if we save you 20 hours per week and your effective hourly rate is $100, that's $8,000 per month in recovered capacity — before counting revenue upside from faster lead response and higher conversion rates.",
  },
  {
    question: "Do I need to change my existing software?",
    answer:
      "Usually not. We build integrations between the tools you already use — your CRM, calendar, email, invoicing software, and others. Sometimes we identify redundant tools you can eliminate, but we never force you onto a new platform.",
  },
  {
    question: "What is the free AI audit?",
    answer:
      "It's a 30-minute discovery call where we map your current workflows, identify your biggest time drains, and give you a plain-language picture of what automation could look like for your specific business. No pitch, no commitment — just a useful conversation.",
  },
  {
    question: "Do you build custom software or use existing tools?",
    answer:
      "Both. We start by evaluating whether existing automation platforms (like Zapier, Make, or AI APIs) can solve your problem before building anything custom. When off-the-shelf tools fit, they're faster and cheaper. When they don't, we build bespoke solutions — as we did with our own product, Motif.",
  },
  {
    question: "What happens after the project is delivered?",
    answer:
      "We train your team on everything we build and document the systems clearly. We remain available for questions after launch. For ongoing changes or new automation work, we offer follow-on project engagements.",
  },
]

export default function FAQPage() {
  return (
    <>
      <FAQSchema questions={faqs} />
      <PageLayout>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="mb-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
              FAQ
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
              Common Questions
            </h1>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about working with Manas AI.
            </p>
          </div>

          <div className="space-y-0 divide-y divide-border/50">
            {faqs.map((faq) => (
              <article key={faq.question} className="py-8">
                <h2 className="text-lg font-semibold text-foreground mb-3">
                  {faq.question}
                </h2>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-3xl border border-primary/20 bg-primary/5 text-center">
            <h2 className="text-xl font-bold text-foreground mb-2">Have another question?</h2>
            <p className="text-muted-foreground mb-6">
              The fastest way to get an answer is a quick 30-minute call.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              Book Free AI Audit <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </PageLayout>
    </>
  )
}
