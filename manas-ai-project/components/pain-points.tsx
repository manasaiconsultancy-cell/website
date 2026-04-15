import { Scissors, Database, MessageSquare } from "lucide-react"

const painPoints = [
  {
    icon: Scissors,
    title: "Stop Paying for 10 Different Tools",
    description: "We audit your software stack and eliminate redundant subscriptions.",
  },
  {
    icon: Database,
    title: "End the Manual Data Entry",
    description: "We build systems that move data between your CRM, inbox, and spreadsheets instantly.",
  },
  {
    icon: MessageSquare,
    title: "Never Miss a Lead",
    description: "Deploy AI agents that respond to after-hours inquiries and book appointments while you sleep.",
  },
]

export function PainPoints() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/5" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-10 -left-32 w-96 h-96 bg-gradient-to-br from-primary/30 to-primary/10 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-10 -right-32 w-[500px] h-[500px] bg-gradient-to-tl from-primary/25 to-transparent rounded-full blur-[120px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            We Solve the Problems That Keep You Working Late
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {painPoints.map((point) => (
            <div
              key={point.title}
              className="group relative flex flex-col p-8 rounded-3xl bg-card border border-border hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <point.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{point.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
