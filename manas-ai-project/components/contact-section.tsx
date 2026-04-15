"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowRight, CheckCircle, Clock, Shield, Sparkles } from "lucide-react"

type FormState = "idle" | "submitting" | "success" | "error"

export function ContactSection() {
  const [formState, setFormState] = useState<FormState>("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [bottleneck, setBottleneck] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormState("submitting")
    setErrorMessage("")

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("business") as string,
      message: bottleneck ? `Biggest bottleneck: ${bottleneck}` : "Free AI Audit request",
      website: formData.get("website") as string,
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (res.status === 429) {
        setFormState("error")
        setErrorMessage("Too many submissions. Please try again later.")
        return
      }

      const result = await res.json()

      if (!res.ok) {
        setFormState("error")
        setErrorMessage(result.error || "Something went wrong. Please try again.")
        return
      }

      setFormState("success")
    } catch {
      setFormState("error")
      setErrorMessage("Network error. Please check your connection and try again.")
    }
  }

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-tl from-primary/10 via-background to-primary/5" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/25 to-primary/10 rounded-full blur-[150px] animate-pulse-glow" />
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-[100px] animate-float" />
        <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-gradient-to-tl from-primary/25 to-transparent rounded-full blur-[120px] animate-float-delayed" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left — copy & benefits */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
              Get Started
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Ready to Reclaim Your Time?
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Book a free audit and discover how AI can transform your operations. No spam, no
              obligations—just a conversation about your business.
            </p>

            <div className="mt-10 space-y-4">
              {[
                { icon: Clock, text: "30-minute discovery call" },
                { icon: Sparkles, text: "Custom automation roadmap" },
                { icon: Shield, text: "No commitment required" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 flex-shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form card */}
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 rounded-[2.5rem] blur-2xl" />

            <div className="relative bg-card border border-border rounded-3xl p-8 sm:p-10 shadow-2xl">
              {formState === "success" ? (
                <div className="text-center py-12">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-6">
                    <CheckCircle className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Thank you!</h3>
                  <p className="text-muted-foreground text-lg">
                    We&apos;ll be in touch within 24 hours to schedule your free AI audit.
                  </p>
                  <button
                    onClick={() => { setFormState("idle"); setBottleneck("") }}
                    className="mt-6 text-sm text-primary hover:underline"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot */}
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label htmlFor="website-hp">Website</label>
                    <input
                      type="text"
                      id="website-hp"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground font-medium">Your Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="John Smith"
                        required
                        className="h-12 bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="business" className="text-foreground font-medium">Business Name</Label>
                      <Input
                        id="business"
                        name="business"
                        placeholder="Smith Realty"
                        required
                        className="h-12 bg-background border-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground font-medium">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@smithrealty.com"
                      required
                      className="h-12 bg-background border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bottleneck" className="text-foreground font-medium">
                      What is your biggest operational bottleneck?
                    </Label>
                    <Select name="bottleneck" onValueChange={setBottleneck}>
                      <SelectTrigger id="bottleneck" className="h-12 bg-background border-border w-full">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Manual data entry and spreadsheets">Manual data entry and spreadsheets</SelectItem>
                        <SelectItem value="Slow lead response times">Slow lead response times</SelectItem>
                        <SelectItem value="Creating social media content">Creating social media content</SelectItem>
                        <SelectItem value="Too many disconnected software tools">Too many disconnected software tools</SelectItem>
                        <SelectItem value="Client onboarding processes">Client onboarding processes</SelectItem>
                        <SelectItem value="Something else">Something else</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {errorMessage && (
                    <div className="p-4 rounded-lg border border-destructive/30 bg-destructive/5">
                      <p className="text-sm text-destructive">{errorMessage}</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={formState === "submitting"}
                    className="w-full h-14 text-base font-semibold shadow-lg shadow-primary/25 disabled:opacity-50"
                  >
                    {formState === "submitting" ? "Submitting..." : "Request Free AI Audit"}
                    {formState !== "submitting" && <ArrowRight className="ml-2 h-5 w-5" />}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
