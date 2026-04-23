import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST ?? "smtp.ionos.de";
const smtpPort = Number(process.env.SMTP_PORT ?? "587");
const smtpUser = process.env.SMTP_USER ?? "info@worldofgourmets.de";
const smtpPass = process.env.SMTP_PASS;
const recipient = process.env.REGIONAL_CONTACT_TO ?? "t.maasch@feinkostspezialisten.de";
const sender = process.env.REGIONAL_CONTACT_FROM ?? smtpUser;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.plz !== "string" ||
    typeof body.message !== "string" ||
    !body.name.trim() ||
    !/^[0-9]{5}$/.test(body.plz) ||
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
      from: `"World of Gourmet Regional" <${sender}>`,
      to: recipient,
      replyTo: sender,
      subject: `Regional-Anfrage von ${name} aus PLZ ${body.plz}`,
      text: [
        "Neue Anfrage zur regionalen Lieferung",
        "",
        `Name: ${name}`,
        `PLZ: ${body.plz}`,
        "",
        "Anfrage:",
        message
      ].join("\n"),
      html: `
        <h2>Neue Anfrage zur regionalen Lieferung</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>PLZ:</strong> ${escapeHtml(body.plz)}</p>
        <p><strong>Anfrage:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Regional contact email failed", error);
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
