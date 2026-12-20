import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { appendInboxMessage } from "@/lib/store";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please share your name (min 2 chars).").max(80),
  email: z.string().trim().email("Please enter a valid email address."),
  intent: z.enum(["engineering", "creator", "freelance", "hello"]),
  message: z
    .string()
    .trim()
    .min(12, "Tell me a bit more (min 12 characters).")
    .max(2000),
  companyWebsite: z.string().max(0).optional().default(""),
});

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local-client";

  const rate = checkRateLimit(`contact:${clientIp}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests. Try again in ${rate.retryAfterSec}s.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message || "Please check all form fields.",
      },
      { status: 400 }
    );
  }

  if (parsed.data.companyWebsite.length > 0) {
    return NextResponse.json({ ok: true, delivery: "filtered" });
  }

  // Always save directly into the /admin inbox
  try {
    await appendInboxMessage({
      name: parsed.data.name,
      email: parsed.data.email,
      intent: parsed.data.intent,
      message: parsed.data.message,
    });
  } catch {
    // Non-fatal: still attempt email delivery below
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  if (!apiKey || !toEmail) {
    return NextResponse.json({
      ok: true,
      delivery: "inbox",
      message: "Message received and saved to inbox.",
    });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: parsed.data.email,
      subject: `[Portfolio · ${parsed.data.intent.toUpperCase()}] Message from ${parsed.data.name}`,
      text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nTrack: ${parsed.data.intent}\n\n${parsed.data.message}`,
    });

    if (error) {
      return NextResponse.json({
        ok: true,
        delivery: "inbox",
        message: "Message saved to inbox.",
      });
    }

    return NextResponse.json({
      ok: true,
      delivery: "sent",
      message: "Message sent cleanly. Expect a reply soon.",
    });
  } catch {
    return NextResponse.json({
      ok: true,
      delivery: "inbox",
      message: "Message saved to inbox.",
    });
  }
}
