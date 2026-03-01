'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useToastStore, type ToastType } from '@/lib/toast';

const typeStyles: Record<ToastType, string> = {
  success: 'bg-clowd-text text-white',
  error: 'bg-red-600 text-white',
  info: 'bg-clowd-text text-white',
};

export function ToastContainer() {
  const { toasts, remove } = useToastStore();
  const reducedMotion = useReducedMotion();

  return (
    <div
      role="region"
      aria-label="Notifications"
      className="fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 flex-col gap-2"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <ToastItem
            key={t.id}
            id={t.id}
            message={t.message}
            type={t.type}
            onDismiss={() => remove(t.id)}
            reducedMotion={!!reducedMotion}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({
  id,
  message,
  type,
  onDismiss,
  reducedMotion,
}: {
  id: string;
  message: string;
  type: ToastType;
  onDismiss: () => void;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      layout
      initial={reducedMotion ? {} : { opacity: 0, y: 12 }}
      animate={reducedMotion ? {} : { opacity: 1, y: 0 }}
      exit={reducedMotion ? {} : { opacity: 0, y: -8 }}
      className={`rounded px-4 py-3 text-sm font-medium shadow-lg ${typeStyles[type]}`}
      role="alert"
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        className="ml-3 border-l border-white/30 pl-3 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </motion.div>
  );
}
