import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[100px] animate-pulse-glow"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-16 h-16 border border-primary/20 rounded-2xl rotate-12 animate-float" />
        <div className="absolute top-1/3 right-[15%] w-12 h-12 bg-primary/10 rounded-full animate-float-delayed" />
        <div
          className="absolute bottom-1/4 left-[20%] w-20 h-20 border border-primary/10 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute bottom-1/3 right-[10%] w-8 h-8 bg-primary/20 rounded-lg rotate-45 animate-float-delayed" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">AI Solutions for Local Business</span>
          </div>

          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance leading-[1.1]">
            Turn AI Into Your{" "}
            <span className="relative z-10 text-primary">Hardest Working</span>{" "}
            Employee.
          </h1>

          <p className="mt-8 text-xl leading-relaxed text-muted-foreground max-w-2xl mx-auto text-pretty">
            We help local businesses automate daily operations, scale marketing, and reclaim 20+ hours a week. Stop doing manual work that software can do for you.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-14 px-8 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
            >
              <Link href="#contact">
                Claim Your Free AI Audit
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-14 px-8 text-base font-semibold backdrop-blur-sm bg-background/50 hover:bg-background/80 transition-all duration-300"
            >
              <Link href="#services">See Our Services</Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-4">
              Trusted by businesses across the Pacific Northwest
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground/60">
              <span className="text-lg font-semibold">Real Estate</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-border" />
              <span className="text-lg font-semibold">Med-Spas</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-border" />
              <span className="text-lg font-semibold">Home Services</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
