/**
 * Site-wide constants.
 * Update these values with your actual business information.
 */

export const SITE_CONFIG = {
  name: "Manas AI Consultancy",
  url: "https://www.manasaiconsultancy.com",
  description:
    "Manas AI Consultancy helps businesses adopt artificial intelligence with strategy, implementation, and training services.",
  tagline: "AI Strategy & Implementation",

  // Update with your actual contact info
  email: "hello@manasaiconsultancy.com",
  phone: "", // e.g. "+1-555-123-4567"

  // Update with your actual location
  address: {
    street: "",
    city: "",
    state: "",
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
    "AI Strategy Consulting",
    "Machine Learning Implementation",
    "AI Readiness Assessment",
    "AI Training and Workshops",
    "Data Strategy & Architecture",
    "AI Governance & Ethics",
    "Natural Language Processing Solutions",
    "Computer Vision Solutions",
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
