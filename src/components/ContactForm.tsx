import { useState } from 'react';
import type { FormEvent } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClass =
  'w-full rounded-xl bg-off-white px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-peach';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: 'New message from your portfolio',
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          botcheck: data.get('botcheck'),
        }),
      });
      const result = await res.json();
      if (result.success) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="pb-16">
      <div className="grid gap-10 rounded-3xl bg-slate-blue p-8 md:grid-cols-2 md:gap-14 md:p-12">
        <div>
          <p className="mb-3 text-sm font-semibold tracking-wide text-peach">Contact</p>
          <h2 className="font-display text-4xl font-semibold text-off-white md:text-5xl">
            Let's talk.
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-lavender">
            Open to Software Engineer roles in Sri Lanka and remote. Send a message
            and I'll reply by email.
          </p>
          <div className="mt-8 flex gap-3">
            <a
              href="https://linkedin.com/in/gihani-wijekoon"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-peach px-6 py-3 font-semibold text-slate-blue"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/GihaniWijekoon"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border-[1.5px] border-off-white px-6 py-2.5 font-semibold text-off-white hover:bg-white/10"
            >
              GitHub
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-off-white">
              Your name
            </label>
            <input id="name" name="name" type="text" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-off-white">
              Your email
            </label>
            <input id="email" name="email" type="email" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-off-white">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className={`${inputClass} resize-none`}
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-peach px-6 py-3.5 font-semibold text-slate-blue disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
          {status === 'sent' && (
            <p className="text-sm text-sage">Thank you! Your message was sent.</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-peach">
              Something went wrong. Please try again, or email me directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}