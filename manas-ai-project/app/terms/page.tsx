import type { Metadata } from "next"
import Link from "next/link"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Manas AI Consulting.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/terms`,
  },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
        >
          ← Back to home
        </Link>

        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">Terms of Service</h1>
        <p className="text-muted-foreground mb-12">Last updated: April 2026</p>

        <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Manas AI Consulting website, you agree to be bound by these
              Terms of Service. If you do not agree to these terms, please do not use our website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">2. Services</h2>
            <p>
              Manas AI Consulting provides AI strategy, implementation, and automation services to
              businesses. The specific scope, deliverables, timeline, and fees for any engagement
              will be defined in a separate written agreement between Manas AI Consulting LLC and
              the client.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">3. Website Use</h2>
            <p>
              You may use this website for lawful purposes only. You agree not to use the site to
              transmit any harmful, offensive, or disruptive content, or to attempt to gain
              unauthorized access to any part of the website or its infrastructure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">4. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, and code, is the
              property of Manas AI Consulting LLC and is protected by applicable intellectual
              property laws. You may not reproduce or distribute any content without prior written
              consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">5. Disclaimer</h2>
            <p>
              This website is provided &quot;as is&quot; without warranties of any kind. Manas AI
              Consulting makes no representations about the accuracy or completeness of the content.
              Results described on this website are illustrative and not guarantees of outcomes for
              any specific engagement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Manas AI Consulting LLC shall not be liable
              for any indirect, incidental, or consequential damages arising out of your use of
              this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">7. Governing Law</h2>
            <p>
              These terms are governed by the laws of the State of Washington, United States,
              without regard to conflict of law principles.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">8. Contact</h2>
            <p>
              Questions about these terms? Contact us at{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary hover:underline">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
