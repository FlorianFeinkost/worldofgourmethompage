import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST ?? "smtp.ionos.de";
const smtpPort = Number(process.env.SMTP_PORT ?? "587");
const smtpUser = process.env.SMTP_USER ?? "info@worldofgourmets.de";
const smtpPass = process.env.SMTP_PASS;
const recipient = process.env.CONTACT_TO ?? smtpUser;
const sender = process.env.CONTACT_FROM ?? smtpUser;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.message !== "string" ||
    !body.name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim()) ||
    !body.message.trim()
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!smtpPass) {
    return NextResponse.json(
      { error: "Email transport is not configured" },
      { status: 500 }
    );
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const message = body.message.trim();

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  try {
    await transporter.sendMail({
      from: `"World of Gourmet" <${sender}>`,
      to: recipient,
      replyTo: email,
      subject: `Allgemeine Anfrage von ${name}`,
      text: [
        "Neue allgemeine Anfrage",
        "",
        `Name: ${name}`,
        `E-Mail: ${email}`,
        "",
        "Nachricht:",
        message
      ].join("\n"),
      html: `
        <h2>Neue allgemeine Anfrage</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>E-Mail:</strong> ${escapeHtml(email)}</p>
        <p><strong>Nachricht:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("General contact email failed", error);
    return NextResponse.json({ error: "Email failed" }, { status: 500 });
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
