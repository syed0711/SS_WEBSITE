import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { contactErrors } from '@/lib/enquiry';
import { enquiryMail } from '@/lib/enquiryEmail';

// Far more than a real enquiry needs.
const MAX_LENGTH = 50_000;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    body = JSON.parse(raw);
    if (raw.length > MAX_LENGTH || !body || typeof body !== 'object' || Object.keys(contactErrors(body)).length) {
      return NextResponse.json({ success: false }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASS,
      },
    });
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.RECEIVER,
      ...enquiryMail(body),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
