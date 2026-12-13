'use client';

import { usePathname } from 'next/navigation';
import { useState, type SubmitEvent } from 'react';
import { SubmitButton } from '@/components/links/Button';
import { contact, contactStatus } from '@/content/contact';
import styles from './Contact.module.css';

export function ContactForm() {
  const pathname = usePathname();
  const [status, setStatus] = useState<keyof typeof contactStatus>('idle');

  async function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    setStatus('sending');

    const response = await fetch(form.action, { method: 'POST', body: new FormData(form) }).catch(() => null);
    if (response?.ok) form.reset();
    setStatus(response?.ok ? 'sent' : 'failed');
  }

  return (
    <form method="post" action="/api/contact" onSubmit={send}>
      <label htmlFor="email" className={styles.label}>
        {contact.emailLabel}
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        autoComplete="email"
        pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
        title={contact.emailFormat}
        placeholder={contact.emailPlaceholder}
        className={styles.input}
      />
      {/* People never see this field. Bots fill it in, and the server drops what they send. */}
      <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.trap} />
      <input name="page" type="hidden" value={pathname} />
      <SubmitButton aria-disabled={status === 'sending'}>{contact.action}</SubmitButton>
      <p role="status" className={styles.status}>
        {contactStatus[status]}
      </p>
    </form>
  );
}
