import { NextResponse } from "next/server"
import { z } from "zod"
import { Resend } from "resend"
import { rateLimit } from "@/lib/rate-limit"

/**
 * Contact Form API Route
 *
 * Security layers:
 *  1. Rate limiting (3 submissions/hour per IP)
 *  2. Honeypot field (catches bots)
 *  3. Zod schema validation
 *  4. Content-Type check
 *
 * Email delivery: Resend (set RESEND_API_KEY in env)
 */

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
    .min(1, "Message is required")
    .max(5000, "Message must be under 5000 characters")
    .trim(),
  website: z.string().max(0, "").optional(),
})

function buildEmailHtml(data: {
  name: string
  email: string
  company?: string
  message: string
}) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #09090b; color: #fafafa; margin: 0; padding: 24px;">
  <div style="max-width: 560px; margin: 0 auto; background: #0c0c0f; border: 1px solid #27272a; border-radius: 16px; overflow: hidden;">

    <!-- Header -->
    <div style="padding: 24px 32px; border-bottom: 1px solid #27272a; background: linear-gradient(135deg, #1a1a2e 0%, #0c0c0f 100%);">
      <div style="display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 18px; font-weight: 800; letter-spacing: 0.15em; color: #fafafa;">MANAS</span>
        <span style="font-size: 11px; font-weight: 700; letter-spacing: 0.25em; color: #a78bfa;">AI</span>
      </div>
      <p style="margin: 8px 0 0; font-size: 13px; color: #a1a1aa;">New Free AI Audit Request</p>
    </div>

    <!-- Body -->
    <div style="padding: 32px;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #27272a; width: 35%;">
            <span style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #a1a1aa;">Name</span>
          </td>
          <td style="padding: 12px 0; border-bottom: 1px solid #27272a;">
            <span style="font-size: 15px; color: #fafafa; font-weight: 500;">${data.name}</span>
          </td>
        </tr>
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #27272a;">
            <span style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #a1a1aa;">Email</span>
          </td>
          <td style="padding: 12px 0; border-bottom: 1px solid #27272a;">
            <a href="mailto:${data.email}" style="font-size: 15px; color: #a78bfa; text-decoration: none;">${data.email}</a>
          </td>
        </tr>
        ${data.company ? `
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #27272a;">
            <span style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #a1a1aa;">Business</span>
          </td>
          <td style="padding: 12px 0; border-bottom: 1px solid #27272a;">
            <span style="font-size: 15px; color: #fafafa; font-weight: 500;">${data.company}</span>
          </td>
        </tr>
        ` : ""}
        <tr>
          <td style="padding: 12px 0;" valign="top">
            <span style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #a1a1aa;">Bottleneck</span>
          </td>
          <td style="padding: 12px 0;">
            <span style="font-size: 15px; color: #fafafa;">${data.message}</span>
          </td>
        </tr>
      </table>

      <!-- CTA -->
      <div style="margin-top: 32px; text-align: center;">
        <a href="mailto:${data.email}?subject=Re: Your Free AI Audit Request"
           style="display: inline-block; padding: 12px 28px; background: #a78bfa; color: #09090b; border-radius: 10px; font-weight: 700; font-size: 14px; text-decoration: none;">
          Reply to ${data.name} →
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="padding: 16px 32px; border-top: 1px solid #27272a; text-align: center;">
      <p style="margin: 0; font-size: 12px; color: #52525b;">
        Manas AI Consulting — Bothell, Washington
      </p>
    </div>
  </div>
</body>
</html>
  `.trim()
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Invalid content type" }, { status: 415 })
  }

  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    "unknown"

  const { success, remaining, resetAt } = rateLimit(ip, 3, 60 * 60 * 1000)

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
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON in request body" }, { status: 400 })
  }

  const result = contactSchema.safeParse(body)
  if (!result.success) {
    const errors = result.error.flatten().fieldErrors
    return NextResponse.json({ error: "Validation failed", errors }, { status: 400 })
  }

  const { name, email, company, message, website } = result.data

  // Honeypot — bot filled the hidden field
  if (website) {
    return NextResponse.json({ success: true })
  }

  // Send email via Resend if API key is configured
  const resendKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_EMAIL || "hello@manasaiconsultancy.com"

  if (resendKey) {
    try {
      const resend = new Resend(resendKey)
      await resend.emails.send({
        from: "Manas AI Website <noreply@manasaiconsultancy.com>",
        to: toEmail,
        replyTo: email,
        subject: `New AI Audit Request — ${name}${company ? ` (${company})` : ""}`,
        html: buildEmailHtml({ name, email, company, message }),
        text: `New AI Audit Request\n\nName: ${name}\nEmail: ${email}\nBusiness: ${company || "N/A"}\nMessage: ${message}`,
      })
    } catch (err) {
      console.error("[Contact] Resend error:", err)
      // Don't fail the request — log and continue
    }
  } else {
    console.log("[Contact Form] No RESEND_API_KEY set — email not sent")
    console.log("[Contact Form]", { name, email, company, message: message.substring(0, 80) })
  }

  return NextResponse.json(
    { success: true },
    { headers: { "X-RateLimit-Remaining": String(remaining) } }
  )
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 })
}
