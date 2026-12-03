import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, delivered: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = sanitizeString(body.name, 120);
  const email = sanitizeString(body.email, 160);
  const subject = sanitizeString(body.subject, 180);
  const message = sanitizeString(body.message, 4000);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3) {
    fieldErrors.subject = "Please enter a subject (at least 3 characters).";
  }
  if (message.length < 10) {
    fieldErrors.message = "Please enter a message (at least 10 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        error: "Please fix the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  // Option 1: Real email delivery via Resend if configured
  if (resendApiKey) {
    try {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [PROFILE.email],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!res.ok) {
        const detail = await res.text();
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            error: "Email provider rejected the delivery request.",
            detail: detail.slice(0, 200),
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        channel: "resend",
        message: "Your message has been delivered to Asif Ansari.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          error: "Network error while contacting email delivery service.",
        },
        { status: 502 }
      );
    }
  }

  // Option 2: Real delivery via configured Webhook URL (e.g., Formspree / custom endpoint)
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          recipient: PROFILE.email,
          sentAt: new Date().toISOString(),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            error: "Configured webhook could not accept the message.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        channel: "webhook",
        message: "Your message has been delivered to Asif Ansari.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          error: "Network error while sending to configured contact webhook.",
        },
        { status: 502 }
      );
    }
  }

  // Honest fallback: never pretend a message was sent when no transport is configured
  const mailtoBody = `Hi Asif,\n\n${message}\n\nBest regards,\n${name} (${email})`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(mailtoBody)}`;

  return NextResponse.json(
    {
      ok: false,
      delivered: false,
      reason: "transport_unconfigured",
      error:
        "Server email transport is not configured yet, so this message was not sent automatically.",
      mailtoUrl,
    },
    { status: 503 }
  );
}
