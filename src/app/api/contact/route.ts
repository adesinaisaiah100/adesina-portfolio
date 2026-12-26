import { NextResponse } from "next/server";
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
    console.info("[Portfolio Contact Local Fallback]", {
      name,
      email,
      subject,
      messageLength: message.length,
    });

    return NextResponse.json({
      ok: true,
      delivered: "local_preview",
      message:
        "Message validated! Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local / Vercel to deliver directly to adesinaisaiah100@gmail.com.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request payload. Please try again." },
      { status: 400 },
    );
  }
}
