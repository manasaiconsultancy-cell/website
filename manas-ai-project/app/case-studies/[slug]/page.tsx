import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check, Clock, Wrench, TrendingUp } from "lucide-react"
import { PageLayout } from "@/components/page-layout"
import { caseStudies, getCaseStudyBySlug } from "@/lib/case-studies"
import { SITE_CONFIG } from "@/lib/site-config"

export const dynamic = "force-static"

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) return {}
  return {
    title: study.title,
    description: study.subtitle,
    alternates: { canonical: `${SITE_CONFIG.url}/case-studies/${slug}` },
    openGraph: {
      title: study.title,
      description: study.subtitle,
      url: `${SITE_CONFIG.url}/case-studies/${slug}`,
    },
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) notFound()

  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Back link */}
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="h-4 w-4" />
          All case studies
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold ${study.industryColor}`}>
              {study.industry}
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {study.duration}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight mb-4">
            {study.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {study.subtitle}
          </p>
        </header>

        {/* Metrics bar */}
        <div className="grid grid-cols-3 gap-4 mb-12 p-6 rounded-2xl bg-card border border-border">
          {study.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-primary mb-1">{m.value}</p>
              <p className="text-xs text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="space-y-12">
          {/* Challenge */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive text-sm font-bold">!</span>
              The Challenge
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {study.challenge}
            </p>
          </section>

          {/* Solution */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">→</span>
              What We Built
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {study.solution}
            </p>
          </section>

          {/* Results */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <TrendingUp className="h-6 w-6 text-primary" />
              The Results
            </h2>
            <ul className="space-y-3">
              {study.results.map((result) => (
                <li key={result} className="flex items-start gap-3">
                  <span className="flex-shrink-0 mt-0.5 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary" />
                  </span>
                  <span className="text-muted-foreground leading-relaxed">{result}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Technologies */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
              <Wrench className="h-6 w-6 text-primary" />
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {study.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-1.5 rounded-full bg-secondary text-sm font-medium text-secondary-foreground border border-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 rounded-3xl border border-primary/20 bg-primary/5">
          <h2 className="text-xl font-bold text-foreground mb-2">
            Get results like these for your business
          </h2>
          <p className="text-muted-foreground mb-6">
            Book a free 30-minute audit. We&apos;ll identify your highest-ROI automation opportunities and give you a clear plan.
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
