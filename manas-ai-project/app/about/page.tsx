import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Manas AI Consulting helps local businesses in Bothell, WA and the Eastside automate operations, scale marketing, and reclaim time with practical AI solutions.",
  alternates: { canonical: `${SITE_CONFIG.url}/about` },
  openGraph: {
    title: "About Manas AI Consulting",
    description: "Enterprise-grade AI automation for local businesses.",
    url: `${SITE_CONFIG.url}/about`,
  },
}

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            About
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            We Build AI That Actually Works
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Enterprise-grade automation for local businesses in Bothell, Washington and across the Eastside.
          </p>
        </div>

        <div className="space-y-16">
          {/* Mission */}
          <section className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-start">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We believe every local business deserves access to the same automation technology that large enterprises use. The difference shouldn&apos;t be budget — it should be fit.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is simple: take the repetitive, manual work off your plate and give you your time back. We don&apos;t sell software subscriptions. We build systems that solve specific problems for your specific business.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "20+", label: "Hours saved per client per week" },
                { value: "60 days", label: "Average time to ROI" },
                { value: "3 wks", label: "Average deployment time" },
                { value: "100%", label: "Flat-fee engagements" },
              ].map((stat) => (
                <div key={stat.label} className="p-5 rounded-2xl bg-card border border-border text-center">
                  <p className="text-2xl font-bold text-primary mb-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* What we do */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">What We Do</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Operations Automation",
                  desc: "Streamlining workflows, client onboarding, and data entry so your team focuses on what matters.",
                },
                {
                  title: "AI Marketing Engines",
                  desc: "Generating a month of localized content in minutes, tailored to your brand voice.",
                },
                {
                  title: "Custom App Development",
                  desc: "Bespoke internal tools built to your exact requirements — no off-the-shelf compromises.",
                },
              ].map((item) => (
                <div key={item.title} className="p-6 rounded-2xl bg-card border border-border">
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Our approach */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Approach</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We start every engagement with a 2-day Launchpad Audit — mapping your workflows, interviewing your team, and identifying the highest-ROI automation opportunities. Then we present a flat-fee Blueprint with clear deliverables and timelines. No hourly billing surprises.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Most clients see full ROI within 60 days. We build it, test it, train your team, and stay available for questions after launch.
            </p>
          </section>

          {/* Why Manas */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Why Manas AI?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We don&apos;t just recommend AI — we build it. Our flagship proprietary app, <strong className="text-foreground">Motif</strong>, processes clinical health data into empathetic milestones. When you work with us, you get the same engineering standards applied to your business: HIPAA-grade security practices, privacy-first data handling, and production-ready systems built to scale.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We&apos;re based in Bothell and serve businesses across the Eastside — Kirkland, Redmond, Bellevue, Woodinville, and beyond. We know this market, and we&apos;re here long-term.
            </p>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}
