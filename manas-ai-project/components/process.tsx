import { Search, FileText, Rocket, Check } from "lucide-react"

const steps = [
  {
    icon: Search,
    number: "01",
    title: "The Launchpad Audit",
    description: "We analyze your bottlenecks, interview your team, and map your current tech stack.",
    duration: "1–2 days",
  },
  {
    icon: FileText,
    number: "02",
    title: "The Blueprint",
    description: "We present a flat-fee, ROI-positive automation plan with clear deliverables and timelines.",
    duration: "3–5 days",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Deployment & Training",
    description: "We build it, test it, and train your team so you see results from day one.",
    duration: "2–4 weeks",
  },
]

export function Process() {
  return (
    <section id="process" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-primary/5" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-gradient-to-br from-primary/30 to-primary/10 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-20 right-10 w-[450px] h-[450px] bg-gradient-to-tl from-primary/25 to-transparent rounded-full blur-[100px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px] animate-pulse-glow" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            How We Work
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Simple, Transparent Process
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From audit to deployment in weeks, not months.
          </p>
        </div>

        <div className="relative">
          {/* Connector line for desktop */}
          <div className="hidden lg:block absolute top-28 left-[calc(16.67%-8px)] right-[calc(16.67%-8px)] h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />

          <div className="grid gap-8 lg:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                <div className="relative flex flex-col items-center text-center p-8 rounded-3xl bg-card border border-border">
                  {/* Step number badge */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg shadow-primary/25">
                    {index + 1}
                  </div>

                  <div className="mt-4 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{step.description}</p>

                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-secondary text-sm font-medium text-muted-foreground">
                    {step.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROI result highlight */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20">
            <Check className="h-5 w-5 text-primary" />
            <span className="text-foreground font-medium">Average client sees ROI within 60 days</span>
          </div>
        </div>
      </div>
    </section>
  )
}
