import React, { useState } from 'react';
import { z } from 'zod';

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  consent: z.literal(true, {
    message: 'Please confirm consent to receive Maison dispatches.',
  }),
});

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email, consent });
    if (!parsed.success) {
      setStatus('error');
      setMessage(parsed.error.issues[0]?.message ?? 'Please check your input.');
      return;
    }

    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      setMessage(
        'Preference saved for this browser session. To connect a live mailing list, configure your ESP endpoint in production.'
      );
      setEmail('');
    }, 300);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-md">
      <div className={`flex flex-col ${compact ? 'gap-2.5' : 'gap-3'}`}>
        <div className="flex flex-col sm:flex-row gap-2">
          <label htmlFor={compact ? 'footer-newsletter-email' : 'home-newsletter-email'} className="sr-only">
            Email address
          </label>
          <input
            id={compact ? 'footer-newsletter-email' : 'home-newsletter-email'}
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            placeholder="Email address"
            aria-invalid={status === 'error'}
            className="h-11 flex-1 border border-[rgba(17,17,16,0.24)] bg-transparent px-4 text-sm text-[#111110] placeholder:text-[#716D66] focus:border-[#111110] focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="h-11 whitespace-nowrap shrink-0 bg-[#111110] px-6 text-xs font-medium uppercase tracking-[0.16em] text-[#F9F8F6] transition-colors hover:bg-[#33312E] disabled:opacity-50"
          >
            {status === 'loading' ? 'Submitting...' : 'Subscribe'}
          </button>
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#716D66] cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (status !== 'idle') setStatus('idle');
            }}
            className="mt-0.5 h-4 w-4 accent-[#111110]"
          />
          <span>
            I agree to receive seasonal dispatches and private collection previews in accordance with the Privacy Policy.
          </span>
        </label>

        {status === 'error' && (
          <p role="alert" className="text-xs text-[#9A3412]">
            {message}
          </p>
        )}
        {status === 'success' && (
          <p role="status" className="text-xs leading-relaxed text-[#14532D]">
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
