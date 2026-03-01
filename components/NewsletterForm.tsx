"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const reducedMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) {
      setStatus('error');
      return;
    }
    // Demo: accept any valid-looking email
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(value)) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus('idle');
          }}
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded border border-clowd-border bg-clowd-bg px-4 py-3 text-clowd-text placeholder:text-clowd-muted focus:outline-none focus:ring-2 focus:ring-clowd-text"
          aria-invalid={status === 'error'}
          aria-describedby={status !== 'idle' ? 'newsletter-status' : undefined}
        />
        <button
          type="submit"
          className="shrink-0 rounded border border-clowd-text bg-clowd-bg px-6 py-3 font-medium text-clowd-text transition-colors hover:bg-clowd-text hover:text-white focus:outline-none focus:ring-2 focus:ring-clowd-text"
        >
          Subscribe
        </button>
      </div>
      <p
        id="newsletter-status"
        role="status"
        className="mt-2 text-sm text-clowd-muted"
      >
        {status === 'success' && 'Thanks! You’re on the list.'}
        {status === 'error' && 'Please enter a valid email address.'}
      </p>
    </form>
  );
}
