'use client';

import { useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { motion } from 'framer-motion';

type Props = { targetDate: Date };

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

export function NewDropContent({ targetDate }: Props) {
  const [now, setNow] = useState(() => new Date());
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = Math.max(0, targetDate.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const units = [
    { value: days, label: 'Days' },
    { value: hours, label: 'Hours' },
    { value: minutes, label: 'Mins' },
    { value: seconds, label: 'Secs' },
  ];

  return (
    <div className="mt-10">
      <p className="text-sm text-clowd-muted">Next drop</p>
      <p className="mt-1 text-clowd-text">
        {targetDate.toLocaleDateString('en-IN', {
          dateStyle: 'long',
        })}
      </p>
      <div className="mt-6 flex flex-wrap gap-4 md:gap-6">
        {units.map(({ value, label }) => (
          <motion.div
            key={label}
            initial={reducedMotion ? {} : { opacity: 0, y: 4 }}
            animate={reducedMotion ? {} : { opacity: 1, y: 0 }}
            className="flex flex-col items-center rounded border border-clowd-border bg-clowd-bg px-6 py-4 min-w-[80px]"
          >
            <span className="text-2xl font-semibold tabular-nums text-clowd-text md:text-3xl">
              {pad(value)}
            </span>
            <span className="mt-1 text-xs text-clowd-muted">{label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
