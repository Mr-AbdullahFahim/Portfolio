// app/api/contact/route.js
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

// Best-effort rate limit (per server instance): 5 messages per 10 minutes per IP.
const hits = new Map();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (limited(ip)) {
      return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
    }

    const body = await request.json();
    const { name, email, subject, description = "", hp_check = "" } = body || {};

    // Honeypot: real visitors never fill this in. Pretend it worked.
    if (hp_check) return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 });

    if (
      typeof name !== "string" || !name.trim() || name.length > 100 ||
      typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 ||
      typeof subject !== "string" || !subject.trim() || subject.length > 150 ||
      typeof description !== "string" || description.length > 2000
    ) {
      return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("EMAIL_USER / EMAIL_PASS are not set.");
      return NextResponse.json({ error: "Mail is not configured." }, { status: 500 });
    }

    // Configure the Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail", // Use your email provider here
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const cleanSubject = subject.replace(/[\r\n]+/g, " ").trim();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Sends the form response to your own email
      replyTo: email, // Hit "Reply" to answer the sender directly
      subject: `Portfolio Contact: ${cleanSubject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${cleanSubject}\n\nMessage:\n${description}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        <p><strong>Subject:</strong> ${esc(cleanSubject)}</p>
        <p><strong>Message:</strong><br/>${esc(description).replace(/\n/g, "<br>")}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Nodemailer error:", error);
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }
}
