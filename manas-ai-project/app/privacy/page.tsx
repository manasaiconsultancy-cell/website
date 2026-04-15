import type { Metadata } from "next"
import Link from "next/link"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Manas AI Consulting.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/privacy`,
  },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
        >
          ← Back to home
        </Link>

        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">Last updated: April 2026</p>

        <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">1. Information We Collect</h2>
            <p>
              When you use our contact form, we collect your name, email address, business name, and the
              information you voluntarily provide about your business needs. We do not collect any
              information automatically beyond standard server logs.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">2. How We Use Your Information</h2>
            <p>
              We use the information you provide solely to respond to your inquiry and communicate
              with you about potential services. We do not sell, rent, or share your personal
              information with third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">3. Data Retention</h2>
            <p>
              We retain contact form submissions for up to 12 months to facilitate follow-up
              communications. After that period, data is deleted unless an active client relationship
              exists.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">4. Cookies</h2>
            <p>
              This website does not use tracking cookies. We may use essential cookies required for
              basic site functionality only.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">5. Third-Party Services</h2>
            <p>
              Our website is hosted on Cloudflare Workers. Cloudflare may process request metadata
              as part of their service. Please review{" "}
              <a
                href="https://www.cloudflare.com/privacypolicy/"
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cloudflare&apos;s Privacy Policy
              </a>{" "}
              for details.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">6. Your Rights</h2>
            <p>
              You have the right to request access to, correction of, or deletion of your personal
              data. To exercise these rights, contact us at{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary hover:underline">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">7. Contact</h2>
            <p>
              If you have questions about this privacy policy, please contact us at{" "}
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
