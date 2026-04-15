import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Clock, TrendingUp } from "lucide-react"
import { PageLayout } from "@/components/page-layout"
import { caseStudies } from "@/lib/case-studies"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Case Studies — Real Results for Local Businesses",
  description:
    "See how Manas AI Consulting has helped real estate agencies, med-spas, and home services companies automate operations and reclaim 20+ hours per week.",
  alternates: { canonical: `${SITE_CONFIG.url}/case-studies` },
  openGraph: {
    title: "AI Automation Case Studies | Manas AI Consulting",
    description: "Real results for local businesses in the Pacific Northwest.",
    url: `${SITE_CONFIG.url}/case-studies`,
  },
}

export default function CaseStudiesPage() {
  return (
    <PageLayout>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Results
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            Real Work. Real Results.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            How we&apos;ve helped local businesses across the Pacific Northwest automate operations, capture more leads, and reclaim time every week.
          </p>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mb-16">
          {[
            { value: "20+", label: "Avg. hours saved/week" },
            { value: "60 days", label: "Avg. time to ROI" },
            { value: "100%", label: "Client satisfaction" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-card border border-border text-center"
            >
              <p className="text-3xl font-bold text-primary mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Case study cards */}
        <div className="space-y-6">
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group block p-8 rounded-3xl bg-card border border-border hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12">
                {/* Left */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold ${study.industryColor}`}>
                      {study.industry}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {study.duration}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-200">
                    {study.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {study.subtitle}
                  </p>
                  <p className="text-xs font-medium text-muted-foreground">
                    Service: {study.service}
                  </p>
                </div>

                {/* Right — metrics */}
                <div className="mt-6 lg:mt-0 lg:flex-shrink-0 lg:w-64">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Key Results
                    </span>
                  </div>
                  <div className="space-y-3">
                    {study.metrics.map((m) => (
                      <div key={m.label} className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">{m.label}</span>
                        <span className="text-sm font-bold text-primary">{m.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                    Read full story <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 rounded-3xl border border-primary/20 bg-primary/5 text-center">
          <h2 className="text-xl font-bold text-foreground mb-2">
            Want results like these?
          </h2>
          <p className="text-muted-foreground mb-6">
            Book a free 30-minute audit and find out exactly how much time and revenue automation could recover for your business.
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
  )
}
