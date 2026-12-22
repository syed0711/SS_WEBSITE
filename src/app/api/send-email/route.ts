import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { enquiryEmail } from '@/lib/enquiryEmail';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, formType } = body;
    const emailContent = enquiryEmail(body);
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
      subject: `New ${formType || 'Form'} Submission from ${name || 'Unknown'}`,
      html: emailContent,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
} 