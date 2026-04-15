import type { Metadata } from "next"
import { SITE_CONFIG } from "@/lib/site-config"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { PainPoints } from "@/components/pain-points"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { Engineering } from "@/components/portfolio"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Manas AI Consulting | Practical AI for Small Business Growth",
  description:
    "We help local businesses automate operations, scale marketing, and reclaim 20+ hours a week. Based in Bothell, Washington. Serving the Eastside.",
  alternates: {
    canonical: SITE_CONFIG.url,
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <PainPoints />
        <Services />
        <Process />
        <Engineering />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
