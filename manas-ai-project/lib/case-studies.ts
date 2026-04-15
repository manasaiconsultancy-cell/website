export type CaseStudy = {
  slug: string
  industry: string
  industryColor: string
  title: string
  subtitle: string
  challenge: string
  solution: string
  results: string[]
  metrics: { label: string; value: string }[]
  technologies: string[]
  duration: string
  service: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "real-estate-lead-automation",
    industry: "Real Estate",
    industryColor: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    title: "How a Bothell Real Estate Agency Reclaimed 20 Hours Per Week",
    subtitle: "AI-powered lead response and CRM automation for a busy independent agency",
    challenge:
      "A five-agent real estate agency in Bothell was losing after-hours leads to larger competitors who had dedicated staff answering inquiries 24/7. The team spent 3–4 hours daily on manual CRM data entry, follow-up emails, and coordinating showing appointments. They estimated they were missing 30–40% of inbound leads entirely.",
    solution:
      "We deployed an AI agent that responds to new inquiries within 5 minutes, qualifies leads with personalized questions, and automatically books discovery calls on the agent's calendar. A second automation syncs all activity into their CRM, generates weekly pipeline reports, and sends follow-up sequences for leads that go cold.",
    results: [
      "Eliminated manual CRM entry — data syncs automatically from email, website forms, and calls",
      "After-hours leads now receive an AI response within 5 minutes, 24/7",
      "Automated 3-touch follow-up sequence for every new lead",
      "Weekly pipeline report generated automatically every Monday morning",
      "Team freed from repetitive tasks — now focused entirely on client relationships",
    ],
    metrics: [
      { label: "Hours saved per week", value: "20+" },
      { label: "Lead response time", value: "< 5 min" },
      { label: "Quote-to-close rate", value: "+34%" },
    ],
    technologies: ["AI Lead Agent", "CRM Integration", "Calendar Automation", "Email Sequences"],
    duration: "3 weeks",
    service: "Operations Automation",
  },
  {
    slug: "med-spa-onboarding-automation",
    industry: "Med-Spa",
    industryColor: "text-pink-400 bg-pink-400/10 border-pink-400/20",
    title: "Med-Spa Cuts Client Onboarding Time by 70% with AI",
    subtitle: "Digital intake, automated reminders, and AI-generated social content for a growing Eastside med-spa",
    challenge:
      "A med-spa with three locations was drowning in paperwork. Client intake happened on paper, staff spent 45+ minutes per new client on manual data entry, appointment reminders were made by phone (often not getting through), and the marketing team was struggling to produce enough social content to stay relevant across three Instagram accounts.",
    solution:
      "We rebuilt their client intake process as a digital-first flow with automated pre-appointment reminders via SMS and email. We then built an AI content engine that generates a month of Instagram posts, captions, and treatment spotlights in under an hour — all matched to the spa's brand voice and seasonal promotions.",
    results: [
      "Digital intake form replaces all paper — data flows directly into practice management system",
      "Automated SMS + email reminders reduced no-shows by 55%",
      "AI generates 30 days of social content in under 60 minutes",
      "Staff no longer spends time on manual reminder calls",
      "Consistent brand voice across all three location accounts",
    ],
    metrics: [
      { label: "Onboarding time reduced", value: "70%" },
      { label: "No-show reduction", value: "55%" },
      { label: "Social content time saved", value: "3 hrs/week" },
    ],
    technologies: ["Digital Intake Forms", "SMS/Email Automation", "AI Content Generation", "Social Scheduling"],
    duration: "4 weeks",
    service: "AI Marketing Engines + Operations Automation",
  },
  {
    slug: "home-services-quote-automation",
    industry: "Home Services",
    industryColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    title: "Home Services Company Closes 40% More Quotes with AI Follow-up",
    subtitle: "Automated quote follow-up and AI scheduling for a plumbing and HVAC company",
    challenge:
      "A family-owned plumbing and HVAC company was sending 60–80 quotes per month and following up on only a fraction of them. The owner was spending 8+ hours per week on scheduling back-and-forth — customers calling to book, cancel, or reschedule. Half of sent quotes expired without any follow-up contact.",
    solution:
      "We built a quote follow-up automation that sends a personalized sequence 24 hours, 3 days, and 7 days after a quote is sent — with a direct booking link. We also deployed an AI scheduling assistant that handles inbound appointment requests, checks technician availability in real-time, and confirms bookings automatically.",
    results: [
      "Every quote now gets a 3-touch automated follow-up sequence",
      "Customers can self-book appointments 24/7 via AI assistant",
      "Scheduling back-and-forth eliminated — owner freed from calendar management",
      "Automated job reminders sent to customers 24 hours before appointment",
      "Monthly revenue reporting automated from job management system",
    ],
    metrics: [
      { label: "Quote close rate increase", value: "+40%" },
      { label: "Hours saved on scheduling", value: "8/week" },
      { label: "Quote follow-up rate", value: "100%" },
    ],
    technologies: ["Quote Automation", "AI Scheduling Assistant", "SMS Reminders", "Calendar Integration"],
    duration: "2 weeks",
    service: "Operations Automation",
  },
]

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug)
}
