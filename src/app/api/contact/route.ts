import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  subject: z.string().trim().min(2, "Please enter a topic or project name.").max(200),
  message: z.string().trim().min(8, "Please write a short message (at least 8 characters).").max(4000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Invalid form submission.";
      return NextResponse.json({ ok: false, error: firstError }, { status: 400 });
    }

    const { name, email, subject, message } = parsed.data;
    const toEmail = process.env.CONTACT_TO_EMAIL || "adesinaisaiah100@gmail.com";
    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      const resend = new Resend(apiKey);
      const fromAddress = process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

      const { error } = await resend.emails.send({
        from: fromAddress,
        to: [toEmail],
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${subject}\n\nMessage:\n${message}`,
      });

      if (error) {
        return NextResponse.json(
          { ok: false, error: "Could not deliver message right now. Please email adesinaisaiah100@gmail.com directly." },
          { status: 502 },
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: "resend",
        message: "Message sent! Adesina will reply directly to your email.",
      });
    }

    // Local preview mode when RESEND_API_KEY is not configured yet
    console.info("[Portfolio Contact Submission]", { name, email, subject, messageLength: message.length });

    return NextResponse.json({
      ok: true,
      delivered: "logged",
      message:
        "Message received! (Email delivery via Resend will activate once RESEND_API_KEY is set in deployment env vars.)",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request payload. Please try again." },
      { status: 400 },
    );
  }
}
