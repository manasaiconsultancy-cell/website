import { Settings, Sparkles, Code, ArrowUpRight } from "lucide-react"

const services = [
  {
    icon: Settings,
    title: "Operations Automation",
    description: "Streamlining workflows and client onboarding so your team can focus on high-value work.",
    features: ["Workflow optimization", "Client onboarding", "Process automation"],
  },
  {
    icon: Sparkles,
    title: "AI Marketing Engines",
    description: "Generating a month of localized social content in minutes, tailored to your brand voice.",
    features: ["Content generation", "Social scheduling", "Brand consistency"],
  },
  {
    icon: Code,
    title: "Custom App Development",
    description: "Bespoke, secure internal tools tailored to your exact needs—no off-the-shelf compromises.",
    features: ["Custom dashboards", "Internal tools", "API integrations"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-tl from-primary/5 via-background to-primary/8" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-0 -right-40 w-[500px] h-[500px] bg-gradient-to-bl from-primary/30 to-primary/5 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-0 -left-40 w-96 h-96 bg-gradient-to-tr from-primary/25 to-transparent rounded-full blur-[80px] animate-pulse-glow" />
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-primary/15 rounded-full blur-[80px] animate-float-delayed" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Our Solutions
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Core Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Enterprise-grade automation built for local businesses.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative flex flex-col p-8 rounded-3xl bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex flex-col h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>

                <div className="pt-6 border-t border-border/50">
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
