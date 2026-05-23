import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || process.env.EMAIL_PASS === "your_gmail_app_password_here") {
      return NextResponse.json({ 
        error: "SMTP Credentials not configured. Please add your real Gmail App Password to your .env.local file." 
      }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New Message from ${name} — Portfolio`,
      html: `
        <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:#09090e;color:#e2e8f0;border-radius:16px;overflow:hidden;border:1px solid rgba(0,242,254,0.15);">
          <div style="background:linear-gradient(135deg,#00f2fe,#4facfe);padding:2rem 2.5rem;">
            <h1 style="margin:0;font-size:1.5rem;font-weight:900;color:#030305;">New Portfolio Message</h1>
            <p style="margin:0.4rem 0 0;font-size:0.85rem;color:rgba(3,3,5,0.7);font-weight:600;">Someone reached out via your contact form</p>
          </div>
          <div style="padding:2.5rem;">
            <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:12px;padding:1.5rem;margin-bottom:1.5rem;">
              <p style="margin:0 0 0.75rem;font-size:0.7rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:#00f2fe;">SENDER DETAILS</p>
              <table style="width:100%;border-collapse:collapse;">
                <tr><td style="padding:0.4rem 0;font-size:0.82rem;color:#64748b;font-weight:600;width:80px;">Name</td><td style="font-size:0.82rem;color:#f1f5f9;font-weight:700;">${name}</td></tr>
                <tr><td style="padding:0.4rem 0;font-size:0.82rem;color:#64748b;font-weight:600;">Email</td><td style="font-size:0.82rem;"><a href="mailto:${email}" style="color:#00f2fe;text-decoration:none;">${email}</a></td></tr>
              </table>
            </div>
            <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:12px;padding:1.5rem;">
              <p style="margin:0 0 0.75rem;font-size:0.7rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:#4facfe;">MESSAGE</p>
              <p style="margin:0;font-size:0.92rem;line-height:1.7;color:#cbd5e1;white-space:pre-wrap;">${message}</p>
            </div>
            <div style="margin-top:2rem;text-align:center;">
              <a href="mailto:${email}" style="display:inline-block;padding:0.85rem 2rem;background:linear-gradient(90deg,#00f2fe,#4facfe);color:#030305;font-weight:900;font-size:0.85rem;letter-spacing:0.06em;text-transform:uppercase;text-decoration:none;border-radius:10px;">Reply to ${name}</a>
            </div>
          </div>
          <div style="padding:1rem 2.5rem;border-top:1px solid rgba(255,255,255,0.05);text-align:center;">
            <p style="margin:0;font-size:0.72rem;color:#475569;">Sent via Shahin Portfolio Contact Form</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Contact form error:", err);
    let errorMessage = "Failed to send message. Please try again.";
    
    if (err && err.code === "EAUTH") {
      errorMessage = "SMTP Authentication failed. Please check your Gmail App Password configuration in .env.local.";
    }
    
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
