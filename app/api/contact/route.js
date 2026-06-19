import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await resend.emails.send({
      from: 'Bookie Blog <onboarding@resend.dev>', // works out of the box on free tier
      to: 'thunpanhasuon@gmail.com', // <-- put YOUR real email here
      replyTo: email,
      subject: subject ? `New message: ${subject}` : 'New contact form message',
      text: `From: ${name} (${email})\n\n${message}`,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error('Email send error:', error);
    return Response.json({ error: 'Failed to send' }, { status: 500 });
  }
}