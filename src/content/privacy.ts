import { site } from './site';

export const privacy = {
  title: 'Privacy notice',
  lead: 'Short and plain: this site collects as little as it can.',
  description: 'How rj-cloud.com handles personal data: what the contact form collects, why, and your rights.',
  updated: 'Last updated 7 December 2026',
  sections: [
    {
      title: 'What we collect',
      text: 'The only personal data this site asks for is the work email you type into the contact form. We use it to reply to your enquiry and for nothing else. It is never sold, shared for marketing or added to a mailing list without your consent.',
    },
    {
      title: 'No tracking',
      text: 'This site sets no cookies and runs no analytics, advertising or tracking scripts. Fonts are served from this site, so no third-party font service sees your visit.',
    },
    {
      title: 'Who processes it',
      text: 'The site is hosted by Vercel, which keeps short-lived technical server logs (such as IP address and time of request) to run and protect the service. Contact form messages are delivered to our inbox through Resend, an email delivery service. Both act on our behalf.',
    },
    {
      title: 'How long we keep it',
      text: 'Enquiry emails are kept as long as needed to handle the enquiry and any work that follows from it, then deleted.',
    },
    {
      title: 'Your rights',
      text: `Under the GDPR you can ask to see, correct or delete the personal data we hold about you, object to its use, or ask for a copy. Email ${site.email} and we will answer within 30 days. You can also complain to your local data protection authority.`,
    },
  ],
};
