import { contactStatus } from '@/content/contact';
import { isEmail, sendEnquiry } from '@/lib/enquiry';

export async function POST(request: Request): Promise<Response> {
  const fields = await readFields(request);
  if (!fields) return new Response(contactStatus.failed, { status: 400 });

  // Only a bot fills in the hidden company field. Say it worked, send nothing.
  if (fields.company) return new Response(contactStatus.sent);
  if (!isEmail(fields.email)) return new Response(contactStatus.failed, { status: 400 });

  try {
    await sendEnquiry(fields);
    return new Response(contactStatus.sent);
  } catch (error) {
    console.error('Enquiry not sent:', error);
    return new Response(contactStatus.failed, { status: 502 });
  }
}

async function readFields(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) return null;

  const read = (name: string) => String(form.get(name) ?? '').trim();
  return { email: read('email'), company: read('company'), page: read('page').slice(0, 200) };
}
