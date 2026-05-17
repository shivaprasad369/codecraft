import { NextResponse } from 'next/server';

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  projectType?: string;
  message?: string;
};

const dummySmtpConfig = {
  host: 'smtp.codecrafterjs.test',
  port: 587,
  from: 'noreply@codecrafter.js',
  to: 'hello@codecrafter.js',
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const payload = (await request.json()) as ContactPayload;
  const name = payload.name?.trim() || '';
  const email = payload.email?.trim() || '';
  const message = payload.message?.trim() || '';

  if (!name || !email || !message) {
    return NextResponse.json({ message: 'Please complete name, email, and message.' }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ message: 'Please enter a valid email address.' }, { status: 400 });
  }

  const simulatedEmail = {
    smtp: dummySmtpConfig,
    subject: `New Codecrafter.js project request from ${name}`,
    replyTo: email,
    body: {
      name,
      email,
      company: payload.company?.trim() || 'Not provided',
      projectType: payload.projectType || 'Company website',
      message,
    },
  };

  console.info('Dummy SMTP contact request', simulatedEmail);

  return NextResponse.json({
    message: 'Message sent through dummy SMTP. Codecrafter.js will reply by email soon.',
  });
}
