import { Shield, Lock, Zap, Code2 } from "lucide-react"

export function Engineering() {
  return (
    <section id="engineering" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-primary/5" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-gradient-to-br from-primary/30 to-primary/10 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-20 right-10 w-[450px] h-[450px] bg-gradient-to-tl from-primary/25 to-transparent rounded-full blur-[100px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px] animate-pulse-glow" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Code2 className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">The Engineering Standard</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance leading-tight">
              We Don&apos;t Just Recommend AI.{" "}
              <span className="text-primary">We Build It.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Our flagship proprietary app,{" "}
              <strong className="text-foreground font-semibold">Motif</strong>, processes clinical health
              data into empathetic milestones. When you work with Manas AI, you get enterprise-grade
              software engineering and strict data privacy, even for the smallest tasks.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                { icon: Shield, label: "HIPAA Compliant", sublabel: "Enterprise security" },
                { icon: Lock, label: "Data Privacy", sublabel: "Your data stays yours" },
                { icon: Zap, label: "Production Ready", sublabel: "Built to scale" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="font-semibold text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.sublabel}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mockup Visual */}
          <div className="relative">
            <div className="absolute inset-4 bg-primary/20 rounded-3xl blur-2xl" />

            <div className="relative aspect-[4/3] rounded-3xl bg-foreground backdrop-blur-sm border border-border overflow-hidden shadow-2xl">
              <div className="p-6 h-full flex flex-col">
                {/* App header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/30 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">M</span>
                    </div>
                    <div>
                      <div className="h-3 w-24 rounded bg-background/30" />
                      <div className="h-2 w-16 rounded bg-background/20 mt-2" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 w-8 rounded-lg bg-background/10" />
                    <div className="h-8 w-8 rounded-lg bg-background/10" />
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[67, 24, 89].map((value, i) => (
                    <div key={i} className="p-4 rounded-xl bg-background/10">
                      <div className="text-2xl font-bold text-background">{value}%</div>
                      <div className="h-2 w-16 rounded bg-background/20 mt-2" />
                    </div>
                  ))}
                </div>

                {/* Grid of items */}
                <div className="grid grid-cols-3 gap-3 flex-1">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-background/5 border border-background/10 flex items-center justify-center"
                    >
                      <div className="h-8 w-8 rounded-full bg-primary/30" />
                    </div>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex-1 h-2 rounded-full bg-background/20 overflow-hidden">
                    <div className="h-full w-2/3 rounded-full bg-primary" />
                  </div>
                  <span className="text-sm font-semibold text-background/60">67%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
