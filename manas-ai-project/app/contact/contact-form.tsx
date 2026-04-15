"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("submitting");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string,
      message: formData.get("message") as string,
      // Honeypot field — bots fill this, humans don't see it
      website: formData.get("website") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.status === 429) {
        setFormState("error");
        setErrorMessage("Too many submissions. Please try again later.");
        return;
      }

      const result = await res.json();

      if (!res.ok) {
        setFormState("error");
        setErrorMessage(result.error || "Something went wrong. Please try again.");
        return;
      }

      setFormState("success");
    } catch {
      setFormState("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  if (formState === "success") {
    return (
      <div className="p-8 rounded-lg border border-[#34d399]/30 bg-[#34d399]/5 text-center">
        <p className="text-lg font-semibold text-[#34d399] mb-2">
          Message sent successfully
        </p>
        <p className="text-[#a1a1aa]">
          Thank you for reaching out. We will get back to you within one
          business day.
        </p>
        <button
          onClick={() => setFormState("idle")}
          className="mt-4 text-sm text-[#a78bfa] hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot — hidden from humans, traps bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-[#fafafa] mb-2"
        >
          Name <span className="text-[#ef4444]">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={100}
          className="w-full px-4 py-3 rounded-lg bg-[#0c0c0f] border border-[#27272a] text-[#fafafa] placeholder-[#52525b] focus:border-[#a78bfa] focus:ring-2 focus:ring-[#a78bfa] focus:ring-offset-2 focus:ring-offset-[#09090b] outline-none transition-colors"
          placeholder="Your name"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-[#fafafa] mb-2"
        >
          Email <span className="text-[#ef4444]">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          maxLength={254}
          className="w-full px-4 py-3 rounded-lg bg-[#0c0c0f] border border-[#27272a] text-[#fafafa] placeholder-[#52525b] focus:border-[#a78bfa] focus:ring-2 focus:ring-[#a78bfa] focus:ring-offset-2 focus:ring-offset-[#09090b] outline-none transition-colors"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label
          htmlFor="company"
          className="block text-sm font-medium text-[#fafafa] mb-2"
        >
          Company
        </label>
        <input
          type="text"
          id="company"
          name="company"
          maxLength={200}
          className="w-full px-4 py-3 rounded-lg bg-[#0c0c0f] border border-[#27272a] text-[#fafafa] placeholder-[#52525b] focus:border-[#a78bfa] focus:ring-2 focus:ring-[#a78bfa] focus:ring-offset-2 focus:ring-offset-[#09090b] outline-none transition-colors"
          placeholder="Your company (optional)"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-[#fafafa] mb-2"
        >
          Message <span className="text-[#ef4444]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          className="w-full px-4 py-3 rounded-lg bg-[#0c0c0f] border border-[#27272a] text-[#fafafa] placeholder-[#52525b] focus:border-[#a78bfa] focus:ring-2 focus:ring-[#a78bfa] focus:ring-offset-2 focus:ring-offset-[#09090b] outline-none transition-colors resize-y"
          placeholder="Tell us about your project and how we can help..."
        />
      </div>

      {errorMessage && (
        <div className="p-4 rounded-lg border border-[#ef4444]/30 bg-[#ef4444]/5">
          <p className="text-sm text-[#ef4444]">{errorMessage}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={formState === "submitting"}
        className="w-full px-6 py-3 rounded-lg bg-[#a78bfa] text-[#09090b] font-semibold hover:bg-[#8b5cf6] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {formState === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
