# Manas AI Consulting — Website

Official website for **Manas AI Consulting**, built with Next.js 16 and deployed on Cloudflare Workers via OpenNext.

Live: [www.manasaiconsultancy.com](https://www.manasaiconsultancy.com)
Repo: [github.com/manasaiconsultancy-cell/website](https://github.com/manasaiconsultancy-cell/website)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + OKLCH color system |
| UI Components | Radix UI + shadcn/ui |
| Forms | Zod validation + rate limiting |
| Deployment | Cloudflare Workers (via OpenNext) |
| Package Manager | pnpm |

---

## Pages & Sections

### Homepage (single-page scrollable)

| Section | Description |
|---|---|
| **Header** | Fixed nav — logo, Services / How We Work / Engineering links, "Book Free Audit" CTA |
| **Hero** | Animated gradient background, floating shapes, headline, trust indicators |
| **Pain Points** | 3 cards — Stop paying for 10 tools / End manual data entry / Never miss a lead |
| **Services** | Operations Automation, AI Marketing Engines, Custom App Development |
| **Process** | 3-step: Launchpad Audit → Blueprint → Deployment (60-day ROI promise) |
| **Engineering** | "Motif" product showcase — HIPAA compliant, data privacy, production ready |
| **Contact** | Left benefits + right form with bottleneck dropdown. Real API integration. |
| **Footer** | Brand, services links, company links, Bothell WA location |

### Additional Pages

| Route | Description |
|---|---|
| `/contact` | Standalone contact page |
| `/about` | About the consultancy |
| `/services` | Services detail page |
| `/case-studies` | Client case studies |
| `/blog` | Blog / articles |
| `/faq` | Frequently asked questions |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |

---

## Design System

The site uses the **Obsidian — High-Contrast Dark** design language with OKLCH color tokens:

- **Primary accent:** Soft violet `oklch(0.72 0.17 280)` — `#a78bfa`
- **Background:** Near-black `oklch(0.09 0.005 265)` — `#09090b`
- **Card surface:** `oklch(0.115 0.005 265)` — `#0c0c0f`
- **Border/secondary:** `oklch(0.2 0.01 265)` — `#27272a`
- **Muted text:** `oklch(0.64 0.01 265)` — `#a1a1aa`
- **Typography:** Geist (headings + body), tight letter-spacing on headings
- **Animations:** gradient-shift, float, pulse-glow, bg-grid-pattern

Full design spec: [DESIGN.md](./DESIGN.md)

---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (`npm install -g pnpm`)
- Wrangler CLI (`pnpm add -g wrangler`) — for Cloudflare deployment

### Local Development

```bash
# Install dependencies
pnpm install

# Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Key variables:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site URL |
| `CONTACT_EMAIL` | Where contact form submissions are sent |
| `RESEND_API_KEY` | Email delivery (Resend) |
| `NEXT_TELEMETRY_DISABLED` | Disables Next.js telemetry |

For Cloudflare Workers, set secrets via the dashboard:
> Workers & Pages → manasaiconsultancy → Settings → Variables

---

## Scripts

| Script | Description |
|---|---|
| `pnpm dev` | Start local dev server |
| `pnpm build` | Build for Node (standard Next.js) |
| `pnpm cf:build` | Build for Cloudflare Workers |
| `pnpm preview` | Build + preview locally on Cloudflare runtime |
| `pnpm deploy` | Build + deploy to Cloudflare Workers |
| `pnpm lint` | Run ESLint |
| `pnpm audit` | Run security audit |

---

## Deployment

The site is deployed to **Cloudflare Workers** using [OpenNext](https://opennext.js.org/cloudflare).

```bash
# Build and deploy
pnpm deploy
```

Wrangler config: [wrangler.jsonc](./wrangler.jsonc)
OpenNext config: [open-next.config.ts](./open-next.config.ts)

---

## Project Structure

```
manas-ai-project/
├── app/
│   ├── page.tsx               # Homepage — all sections assembled
│   ├── layout.tsx             # Root layout, metadata, fonts
│   ├── globals.css            # OKLCH theme, animations, bg patterns
│   ├── privacy/page.tsx       # Privacy Policy
│   ├── terms/page.tsx         # Terms of Service
│   ├── contact/               # Standalone contact page
│   ├── about/
│   ├── services/
│   ├── case-studies/
│   ├── blog/
│   ├── faq/
│   └── api/contact/route.ts   # Contact API — rate limiting + Zod validation
├── components/
│   ├── header.tsx             # Fixed nav with scroll effect + mobile menu
│   ├── hero.tsx               # Animated hero section
│   ├── pain-points.tsx        # 3-card problem section
│   ├── services.tsx           # 3 service pillars
│   ├── process.tsx            # 3-step process with connector line
│   ├── portfolio.tsx          # Engineering / Motif showcase
│   ├── contact-section.tsx    # Contact form with real API + benefits panel
│   ├── footer.tsx             # Footer with links and location
│   ├── structured-data.tsx    # JSON-LD schema for SEO
│   └── ui/                    # shadcn/ui components (button, input, label, select)
├── lib/
│   ├── site-config.ts         # Site-wide constants
│   ├── rate-limit.ts          # In-memory rate limiter
│   └── utils.ts               # cn() helper
├── DESIGN.md                  # Design system specification
├── wrangler.jsonc             # Cloudflare Workers config
└── open-next.config.ts        # OpenNext adapter config
```

---

## Revamp Status

> Tracking the full website redesign against the V0 design reference.

### Phase 1 — Full Revamp (completed April 2026)
- [x] Initial deployment on Cloudflare Workers
- [x] Obsidian dark theme with OKLCH color system
- [x] All CSS animations — gradient-shift, float, pulse-glow, grid patterns
- [x] Header — fixed nav, scroll blur effect, mobile hamburger menu
- [x] Hero — animated gradients, floating shapes, badge, trust indicators
- [x] Pain Points section — 3 hover cards with gradient overlay
- [x] Services — 3 core service pillars matching V0 design
- [x] Process — 3-step with connector line and 60-day ROI badge
- [x] Engineering — Motif product showcase with mock dashboard UI
- [x] Contact section — 2-column layout, bottleneck dropdown, real API integration
- [x] Footer — brand, links, Bothell WA location, copyright
- [x] Privacy Policy page
- [x] Terms of Service page
- [x] shadcn/ui components (button, input, label, select)

### Phase 2 — Upcoming
- [ ] Case studies with rich layouts and real client stories
- [ ] Blog with MDX support
- [ ] About page redesign with team/founder section
- [ ] Email delivery integration (Resend)
- [ ] Performance audit and Core Web Vitals optimization
- [ ] OG image for social sharing

---

## Contact

**Manas AI Consulting**
Location: Bothell, Washington — Serving the Eastside
Email: [hello@manasaiconsultancy.com](mailto:hello@manasaiconsultancy.com)
LinkedIn: [linkedin.com/company/manasaiconsultancy](https://www.linkedin.com/company/manasaiconsultancy)
