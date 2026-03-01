'use client';

import { useState } from 'react';
import { useToastStore } from '@/lib/toast';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const toast = useToastStore((s) => s.add);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email';
    if (!message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast('Please fix the errors below.', 'error');
      return;
    }
    setStatus('success');
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    toast('Message sent. We’ll get back to you soon.', 'success');
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12 md:px-6 md:py-20">
      <h1 className="text-3xl font-semibold text-clowd-text md:text-4xl">
        Contact
      </h1>
      <p className="mt-2 text-clowd-muted">
        Questions or feedback? Send us a note.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-clowd-text">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-4 py-3 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
            aria-required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-err' : undefined}
          />
          {errors.name && (
            <p id="contact-name-err" className="mt-1 text-sm text-red-600" role="alert">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-clowd-text">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-4 py-3 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
            aria-required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-err' : undefined}
          />
          {errors.email && (
            <p id="contact-email-err" className="mt-1 text-sm text-red-600" role="alert">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-clowd-text">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-4 py-3 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
            aria-required
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'contact-message-err' : undefined}
          />
          {errors.message && (
            <p id="contact-message-err" className="mt-1 text-sm text-red-600" role="alert">
              {errors.message}
            </p>
          )}
        </div>
        {status === 'success' && (
          <p className="rounded bg-green-50 p-3 text-sm text-green-800" role="status">
            Thanks! Your message has been sent.
          </p>
        )}
        <button
          type="submit"
          className="w-full rounded bg-clowd-text py-3 font-medium text-white transition-colors hover:bg-clowd-text/90 focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
        >
          Send message
        </button>
      </form>
    </div>
  );
}
