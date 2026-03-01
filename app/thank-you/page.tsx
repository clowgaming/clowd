'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getLastOrder } from '@/lib/order';
import type { Order } from '@/types';

export default function ThankYouPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const last = getLastOrder() as Order | null;
    setOrder(last);
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-clowd-muted">Loading…</p>
      </div>
    );
  }

  const hasOrder = order && (order as Order).id && (order as Order).items;

  if (!hasOrder) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-clowd-text">No order found</h1>
        <p className="mt-4 text-clowd-muted">
          We couldn’t find a recent order. If you just placed one, try refreshing or check your email.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block rounded bg-clowd-text px-6 py-3 font-medium text-white hover:bg-clowd-text/90 focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const o = order as Order;
  const maskPhone = (phone: string) => {
    if (phone.length < 4) return '****';
    return phone.slice(0, 2) + '****' + phone.slice(-2);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 md:px-6 md:py-16">
      <h1 className="text-3xl font-semibold text-clowd-text md:text-4xl">
        Thank you for your order
      </h1>
      <p className="mt-2 text-clowd-muted">
        Order <strong className="text-clowd-text">{o.id}</strong> ·{' '}
        {new Date(o.date).toLocaleString('en-IN', { dateStyle: 'long', timeStyle: 'short' })}
      </p>

      <section className="mt-10 border-t border-clowd-border pt-8">
        <h2 className="text-lg font-semibold text-clowd-text">Shipping to</h2>
        <p className="mt-2 font-medium text-clowd-text">{o.shippingDetails.fullName}</p>
        <p className="text-clowd-muted">{o.shippingDetails.addressLine1}</p>
        {o.shippingDetails.addressLine2 && (
          <p className="text-clowd-muted">{o.shippingDetails.addressLine2}</p>
        )}
        <p className="text-clowd-muted">
          {o.shippingDetails.city}, {o.shippingDetails.state} {o.shippingDetails.pincode}
        </p>
        <p className="text-clowd-muted">{o.shippingDetails.country}</p>
        <p className="mt-1 text-clowd-muted">Phone: {maskPhone(o.shippingDetails.phone)}</p>
      </section>

      <section className="mt-8 border-t border-clowd-border pt-8">
        <h2 className="text-lg font-semibold text-clowd-text">Items</h2>
        <ul className="mt-4 space-y-4" role="list">
          {o.items.map((item) => (
            <li key={`${item.productId}-${item.size}`} className="flex gap-4">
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
                <p className="font-medium text-clowd-text">{item.name}</p>
                <p className="text-sm text-clowd-muted">
                  {item.size} × {item.quantity}
                </p>
              </div>
              <p className="shrink-0 font-medium text-clowd-text">
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-clowd-border pt-4 font-semibold text-clowd-text">
          <span>Total paid</span>
          <span>₹{o.total.toLocaleString('en-IN')}</span>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/shop"
          className="rounded bg-clowd-text px-6 py-3 font-medium text-white hover:bg-clowd-text/90 focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
        >
          Continue shopping
        </Link>
        <Link
          href="/lookbook"
          className="rounded border border-clowd-text px-6 py-3 font-medium text-clowd-text hover:bg-clowd-border focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
        >
          View Lookbook
        </Link>
        <button
          type="button"
          onClick={() => typeof window !== 'undefined' && window.print()}
          className="rounded border border-clowd-border px-6 py-3 font-medium text-clowd-text hover:bg-clowd-border focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
        >
          Print / Download receipt
        </button>
      </div>
    </div>
  );
}
