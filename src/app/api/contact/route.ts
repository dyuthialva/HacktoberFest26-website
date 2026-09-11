import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';


export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    // Configure SMTP transporter using environment variables
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      family: 4, // Force IPv4 — avoids ENETUNREACH on networks without IPv6
      connectionTimeout: 30000,
    } as any);

    await transporter.sendMail({
      from: `"Hacktoberfest Contact Form" <${process.env.SMTP_USER}>`,
      to: "krushnakant.patil24@pccoepune.org",
      replyTo: email,
      subject: `[HacktoberFest'26] New Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: monospace; background: #10201d; color: #f7f7f2; padding: 32px; border-radius: 4px; max-width: 600px;">
          <div style="border-bottom: 2px solid #f5b726; padding-bottom: 16px; margin-bottom: 24px;">
            <h1 style="color: #f5b726; font-size: 20px; margin: 0; text-transform: uppercase; letter-spacing: 2px;">
              HacktoberFest '26
            </h1>
            <p style="color: #8bb2de; font-size: 11px; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1px;">
              // NEW MESSAGE FROM CONTACT FORM
            </p>
          </div>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #f5b726; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; width: 80px;">NAME</td>
              <td style="padding: 8px 12px; color: #f7f7f2; font-size: 14px; border-left: 2px solid #2e4742;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #f5b726; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">EMAIL</td>
              <td style="padding: 8px 12px; color: #8bb2de; font-size: 14px; border-left: 2px solid #2e4742;">
                <a href="mailto:${email}" style="color: #8bb2de;">${email}</a>
              </td>
            </tr>
          </table>

          <div style="margin-top: 24px; border: 2px solid #2e4742; padding: 20px; background: #1a2f2a;">
            <p style="color: #e53927; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 12px;">MESSAGE</p>
            <p style="color: #f7f7f2; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>

          <p style="margin-top: 24px; color: #f7f7f2aa; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">
            // Reply directly to this email to respond to ${name}
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('[Contact API] Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
