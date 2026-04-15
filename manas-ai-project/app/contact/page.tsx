import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Manas AI Consultancy to discuss your AI strategy, implementation, or training needs.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
  openGraph: {
    title: "Contact Manas AI Consultancy",
    description: "Start a conversation about your AI project.",
    url: `${SITE_CONFIG.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen px-6 py-24 max-w-2xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#fafafa] mb-4">
          Get in Touch
        </h1>
        <p className="text-lg text-[#a1a1aa]">
          Tell us about your project and we will get back to you within one
          business day.
        </p>
      </header>

      <ContactForm />

      <div className="mt-12 pt-8 border-t border-[#27272a]">
        <p className="text-sm text-[#a1a1aa]">
          You can also reach us directly at{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-[#a78bfa] hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
        </p>
      </div>
    </main>
  );
}
