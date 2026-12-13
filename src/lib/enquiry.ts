import { site } from '@/content/site';

export type Enquiry = { email: string; page: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isEmail = (value: string): boolean => value.length <= 254 && EMAIL.test(value);

/** Delivers an enquiry to the RJ Cloud inbox through Resend. Throws when it could not be sent. */
export async function sendEnquiry({ email, page }: Enquiry): Promise<void> {
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO = site.email } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) throw new Error('RESEND_API_KEY and CONTACT_FROM must be set');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      reply_to: email,
      subject: 'Book a call',
      text: `${email} would like to book a call.\n\nSent from: ${site.url}${page}`,
    }),
  });
  if (!response.ok) throw new Error(`Resend answered ${response.status}`);
}
