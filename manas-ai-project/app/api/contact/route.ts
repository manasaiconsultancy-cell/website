import { NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";

/**
 * Contact Form API Route
 *
 * Security layers:
 *  1. Rate limiting (3 submissions/hour per IP)
 *  2. Honeypot field (catches bots)
 *  3. Zod schema validation
 *  4. Content-Type check
 *
 * TODO: Connect to your email service (Resend, SendGrid, etc.)
 *       or forward to a form backend (Formspree, etc.)
 */

// Validation schema
const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters")
    .trim(),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email must be under 254 characters")
    .trim()
    .toLowerCase(),
  company: z
    .string()
    .max(200, "Company name must be under 200 characters")
    .trim()
    .optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be under 5000 characters")
    .trim(),
  // Honeypot — this field should be hidden in the UI and left empty
  // Bots auto-fill it, real users don't see it
  website: z.string().max(0, "").optional(),
});

export async function POST(request: Request) {
  // --- Content-Type check ---
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json(
      { error: "Invalid content type" },
      { status: 415 }
    );
  }

  // --- Rate limiting ---
  // Use Cloudflare's connecting IP header (most reliable behind CF proxy)
  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    "unknown";

  const { success, remaining, resetAt } = rateLimit(ip, 3, 60 * 60 * 1000);

  if (!success) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  // --- Parse and validate ---
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON in request body" },
      { status: 400 }
    );
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    const errors = result.error.flatten().fieldErrors;
    return NextResponse.json({ error: "Validation failed", errors }, { status: 400 });
  }

  const { name, email, company, message, website } = result.data;

  // --- Honeypot check ---
  // If "website" field has any value, it's a bot — silently accept to not tip it off
  if (website) {
    return NextResponse.json({ success: true });
  }

  // --- Send the message ---
  // TODO: Replace this with your actual email/notification service
  //
  // Option A: Resend (https://resend.com)
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: 'contact@manasaiconsultancy.com',
  //     to: 'hello@manasaiconsultancy.com',
  //     subject: `Contact from ${name}${company ? ` (${company})` : ''}`,
  //     text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\n\n${message}`,
  //   });
  //
  // Option B: Formspree (https://formspree.io) — no backend code needed
  //   Forward the form directly from the client to Formspree instead of this API route.
  //
  // Option C: Simple webhook (Slack, Discord, etc.)
  //   await fetch(process.env.SLACK_WEBHOOK_URL, {
  //     method: 'POST',
  //     body: JSON.stringify({ text: `New contact: ${name} (${email}) - ${message}` }),
  //   });

  console.log("[Contact Form]", { name, email, company, message: message.substring(0, 50) });

  return NextResponse.json(
    { success: true },
    {
      headers: {
        "X-RateLimit-Remaining": String(remaining),
      },
    }
  );
}

// Block other HTTP methods
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
