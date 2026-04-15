import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { ContactSection } from "@/components/contact-section"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Book Your Free AI Audit",
  description:
    "Book a free 30-minute discovery call with Manas AI Consulting. We'll map your workflows, identify automation opportunities, and give you a clear plan.",
  alternates: { canonical: `${SITE_CONFIG.url}/contact` },
  openGraph: {
    title: "Book Free AI Audit | Manas AI Consulting",
    description: "30-minute discovery call. No commitment. Custom automation roadmap.",
    url: `${SITE_CONFIG.url}/contact`,
  },
}

export default function ContactPage() {
  return (
    <PageLayout>
      <ContactSection />
    </PageLayout>
  )
}
