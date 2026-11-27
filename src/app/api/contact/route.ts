import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(180),
  service: z.string().trim().min(2).max(100),
  budget: z.string().trim().max(100).optional().default("Not specified"),
  details: z.string().trim().min(20).max(5000),
  website: z.string().optional().default("")
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
    // Honeypot: silently accept bot submissions without sending mail.
    if (parsed.data.website) return NextResponse.json({ ok: true });
    const { name, email, service, budget, details } = parsed.data;

    const required = ["SMTP_HOST","SMTP_PORT","SMTP_USER","SMTP_PASSWORD","CONTACT_TO","CONTACT_FROM"];
    const missing = required.filter((key) => !process.env[key]);
    if (missing.length) return NextResponse.json({ error: "The contact form is not fully configured yet. Please try again later." }, { status: 503 });

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
    });
    await transporter.sendMail({
      from: process.env.CONTACT_FROM,
      to: process.env.CONTACT_TO,
      replyTo: email,
      subject: `New NEXORA project inquiry — ${service}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\nBudget: ${budget}\n\nProject details:\n${details}`
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "We couldn't send your inquiry right now. Please try again shortly." }, { status: 500 });
  }
}
