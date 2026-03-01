'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useCartStore } from '@/lib/cart-store';
import Image from 'next/image';

type CartDrawerProps = { open: boolean; onClose: () => void };

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const items = useCartStore((s) => s.items);
  const getCount = useCartStore((s) => s.getCount);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const focusable = ref.current?.querySelectorAll(
      'button, [href], input, select, textarea'
    );
    const first = focusable?.[0] as HTMLElement | undefined;
    const last = focusable?.[focusable.length - 1] as HTMLElement | undefined;
    first?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      }
      if (e.key === 'Tab' && !e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const count = getCount();
  const subtotal = getSubtotal();
  const isEmpty = count === 0;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 bg-black/20"
            onClick={onClose}
            aria-hidden
          />
          <motion.aside
            ref={ref}
            initial={reducedMotion ? {} : { x: '100%' }}
            animate={reducedMotion ? {} : { x: 0 }}
            exit={reducedMotion ? {} : { x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-clowd-border bg-clowd-bg shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-clowd-border px-4 py-4">
              <h2 className="text-lg font-semibold text-clowd-text">
                Cart ({count})
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded p-2 text-clowd-muted transition-colors hover:bg-clowd-border hover:text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                aria-label="Close cart"
              >
                <span className="text-xl">×</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              {isEmpty ? (
                <p className="text-clowd-muted">Your cart is empty.</p>
              ) : (
                <ul className="space-y-4" role="list">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-4 border-b border-clowd-border pb-4"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded bg-clowd-border">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={onClose}
                          className="font-medium text-clowd-text hover:underline focus:outline-none focus:ring-2 focus:ring-clowd-text"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-clowd-muted">
                          {item.size} · ₹{item.price.toLocaleString('en-IN')}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            className="h-7 w-7 rounded border border-clowd-border text-clowd-text hover:bg-clowd-border focus:outline-none focus:ring-2 focus:ring-clowd-text"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="h-7 w-7 rounded border border-clowd-border text-clowd-text hover:bg-clowd-border focus:outline-none focus:ring-2 focus:ring-clowd-text"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId, item.size)}
                            className="ml-2 text-sm text-clowd-muted underline hover:text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <p className="shrink-0 font-medium text-clowd-text">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-clowd-border px-4 py-4">
              <div className="mb-4 flex justify-between text-clowd-text">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <Link
                href={isEmpty ? '#' : '/checkout'}
                onClick={(e) => {
                  if (isEmpty) e.preventDefault();
                  else onClose();
                }}
                className={`block w-full rounded border border-clowd-text py-3 text-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2 ${
                  isEmpty
                    ? 'cursor-not-allowed border-clowd-border bg-clowd-border text-clowd-muted pointer-events-none'
                    : 'bg-clowd-text text-white hover:bg-clowd-text/90'
                }`}
                aria-disabled={isEmpty}
                tabIndex={isEmpty ? -1 : 0}
              >
                {isEmpty ? 'Checkout (cart empty)' : 'Checkout'}
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
