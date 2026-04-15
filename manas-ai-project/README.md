# Manas AI Consultancy — Website

Official website for **Manas AI Consultancy**, built with Next.js 15 and deployed on Cloudflare Workers via OpenNext.

Live: [www.manasaiconsultancy.com](https://www.manasaiconsultancy.com)
Repo: [github.com/manasaiconsultancy-cell/website](https://github.com/manasaiconsultancy-cell/website)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | Radix UI + shadcn/ui |
| Forms | React Hook Form + Zod |
| Deployment | Cloudflare Workers (via OpenNext) |
| Package Manager | pnpm |

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, services overview, value proposition |
| `/about` | About the consultancy |
| `/services` | Full services list |
| `/case-studies` | Client case studies |
| `/blog` | Blog / articles |
| `/faq` | Frequently asked questions |
| `/contact` | Contact form |

---

## Design System

The site uses the **Obsidian — High-Contrast Dark** design language:

- **Primary accent:** Soft violet `#a78bfa`
- **Background:** Near-black `#09090b`
- **Success/highlights:** Emerald `#34d399`
- **Surface scale:** Zinc-based grays
- **Typography:** Geist (headings + body)
- **Philosophy:** Borders over shadows, flat and precise, accent colors for function only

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
├── app/                  # Next.js App Router pages & API routes
│   ├── page.tsx          # Home
│   ├── about/
│   ├── services/
│   ├── case-studies/
│   ├── blog/
│   ├── faq/
│   ├── contact/
│   └── api/contact/      # Contact form API endpoint
├── components/           # Shared UI components
├── lib/                  # Utilities, config, helpers
│   ├── site-config.ts    # Site-wide constants (name, URL, services, etc.)
│   ├── rate-limit.ts     # Rate limiting for API routes
│   └── utils.ts          # Tailwind utility helpers
├── scripts/              # Build scripts
├── DESIGN.md             # Design system specification
├── wrangler.jsonc        # Cloudflare Workers config
└── open-next.config.ts   # OpenNext adapter config
```

---

## Revamp Status

> This section tracks the ongoing website redesign.

- [x] Initial deployment on Cloudflare Workers
- [x] Base project structure and all pages scaffolded
- [ ] Design revamp — Obsidian dark theme implementation
- [ ] Homepage hero redesign
- [ ] Services page overhaul
- [ ] Case studies with rich layouts
- [ ] Blog with MDX support
- [ ] Animations and transitions
- [ ] Performance audit and optimization

---

## Contact

**Manas AI Consultancy**
Email: [hello@manasaiconsultancy.com](mailto:hello@manasaiconsultancy.com)
LinkedIn: [linkedin.com/company/manasaiconsultancy](https://www.linkedin.com/company/manasaiconsultancy)
