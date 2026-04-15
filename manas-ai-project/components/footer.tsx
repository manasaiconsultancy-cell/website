import Link from "next/link"
import { MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-secondary/20">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">
          {/* Brand column */}
          <div className="lg:max-w-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex flex-col leading-none">
                <span className="text-xl font-bold tracking-[0.2em] text-foreground uppercase">
                  MANAS
                </span>
                <span className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">
                  AI
                </span>
              </div>
              <span className="text-muted-foreground">|</span>
              <span className="text-sm text-muted-foreground">Consulting</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Enterprise-grade AI automation for local businesses. Transform your operations in weeks, not months.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
              <span>Based in Bothell, Washington. Serving the Eastside.</span>
            </div>
          </div>

          {/* Links columns */}
          <div className="grid grid-cols-2 gap-12 lg:gap-24">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">Services</h4>
              <nav className="flex flex-col gap-3">
                <Link href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Operations Automation
                </Link>
                <Link href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  AI Marketing Engines
                </Link>
                <Link href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Custom Development
                </Link>
              </nav>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">Company</h4>
              <nav className="flex flex-col gap-3">
                <Link href="#process" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  How We Work
                </Link>
                <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Manas AI Consulting LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
