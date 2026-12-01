import React, { useState } from 'react';
import { z } from 'zod';
import { BRAND_INFO } from '../../data/brand';
import { usePageMeta } from '../../hooks/usePageMeta';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please provide your name.'),
  email: z.string().trim().email('Please provide a valid email address.'),
  subject: z.string().trim().min(3, 'Please specify an inquiry subject.'),
  message: z.string().trim().min(10, 'Please include at least 10 characters in your message.'),
});

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Private Salon Appointment');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  usePageMeta({
    title: 'Contact Atelier — VÉRANE',
    description: 'Contact the VÉRANE Paris atelier, arrange private salon fittings, or inquire about international client services.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse({ name, email, subject, message });
    if (!parsed.success) {
      setStatus('error');
      setFeedback(parsed.error.issues[0]?.message ?? 'Please check the form fields.');
      return;
    }

    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      setFeedback(
        'Your inquiry has been validated in this static preview. Connect a serverless form endpoint (such as Formspree or Resend) to dispatch live client emails.'
      );
      setMessage('');
    }, 300);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 py-14 lg:py-20">
      <header className="max-w-3xl border-b border-[rgba(17,17,16,0.12)] pb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#716D66]">Client Services</p>
        <h1 className="mt-2 font-editorial text-4xl sm:text-5xl text-[#111110]">
          Contact &amp; Salon Appointments
        </h1>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-8 text-sm text-[#4A4843]">
          <div>
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#716D66]">Paris Flagship Salon</h2>
            <p className="mt-2 font-editorial text-2xl text-[#111110]">{BRAND_INFO.headquarters}</p>
            <p className="mt-1">{BRAND_INFO.hours}</p>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#716D66]">Direct Correspondence</h2>
            <p className="mt-2">{BRAND_INFO.email}</p>
            <p className="mt-1 tabular-nums">{BRAND_INFO.phone}</p>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#716D66]">Ateliers</h2>
            <ul className="mt-2 space-y-1.5">
              {BRAND_INFO.ateliers.map((atelier) => (
                <li key={atelier}>{atelier}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-5 border border-[rgba(17,17,16,0.12)] bg-[#EFECE6]/45 p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Inquiry Topic
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 h-11 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] px-3.5 text-sm"
              >
                <option value="Private Salon Appointment">Private Salon Appointment</option>
                <option value="Sizing & Alteration Advice">Sizing &amp; Alteration Advice</option>
                <option value="Order & Courier Inquiry">Order &amp; Courier Inquiry</option>
                <option value="Press & Archive Loan">Press &amp; Archive Loan</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs uppercase tracking-[0.14em] text-[#716D66]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full border border-[rgba(17,17,16,0.2)] bg-[#F9F8F6] p-3.5 text-sm"
              />
            </div>

            {status === 'error' && (
              <p role="alert" className="text-xs text-[#9A3412]">{feedback}</p>
            )}
            {status === 'success' && (
              <p role="status" className="text-xs leading-relaxed text-[#14532D]">{feedback}</p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="h-12 bg-[#111110] px-8 text-xs uppercase tracking-[0.18em] text-[#F9F8F6] transition-colors hover:bg-[#33312E] disabled:opacity-50"
            >
              {status === 'loading' ? 'Validating...' : 'Send Inquiry'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
