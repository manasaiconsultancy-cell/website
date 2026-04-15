/**
 * Site-wide constants.
 * Update these values with your actual business information.
 */

export const SITE_CONFIG = {
  name: "Manas AI Consulting",
  url: "https://www.manasaiconsultancy.com",
  description:
    "We help local businesses automate daily operations, scale marketing, and reclaim 20+ hours a week. Based in Bothell, Washington. Serving the Eastside.",
  tagline: "Practical AI for Local Business",

  // Update with your actual contact info
  email: "hello@manasaiconsultancy.com",
  phone: "", // e.g. "+1-555-123-4567"

  // Location
  address: {
    street: "",
    city: "Bothell",
    state: "WA",
    zip: "",
    country: "US",
  },

  // Social profiles — update with your actual URLs
  social: {
    linkedin: "https://www.linkedin.com/company/manasaiconsultancy",
    twitter: "", // e.g. "https://x.com/manasai"
    github: "", // e.g. "https://github.com/manasai"
  },

  // Services offered — used for structured data and throughout the site
  services: [
    "Operations Automation",
    "AI Marketing Engines",
    "Custom App Development",
    "Workflow Optimization",
    "Client Onboarding Automation",
    "AI Strategy Consulting",
  ],

  // Areas of expertise — used for structured data (knowsAbout)
  expertise: [
    "Artificial Intelligence",
    "Machine Learning",
    "Natural Language Processing",
    "Computer Vision",
    "Large Language Models",
    "AI Strategy",
    "Digital Transformation",
    "Data Engineering",
    "AI Ethics and Governance",
    "Enterprise AI",
  ],
} as const;
