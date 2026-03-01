'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/lib/cart-store';
import { useToastStore } from '@/lib/toast';
import { generateOrderId, saveLastOrder } from '@/lib/order';
import type { Order } from '@/types';

const SHIPPING_COST = 99;

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const getSubtotal = useCartStore((s) => s.getSubtotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const toast = useToastStore((s) => s.add);

  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
    upiId: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = getSubtotal();
  const shipping = items.length > 0 ? SHIPPING_COST : 0;
  const total = subtotal + shipping;

  useEffect(() => {
    if (items.length === 0 && !processing) {
      toast('Your cart is empty. Add items to checkout.', 'info');
      router.replace('/shop');
    }
  }, [items.length, processing, router, toast]);

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit Indian phone number';
    if (!form.addressLine1.trim()) e.addressLine1 = 'Address line 1 is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.state.trim()) e.state = 'State is required';
    if (!form.pincode.trim()) e.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(form.pincode)) e.pincode = 'Pincode must be 6 digits';
    if (!form.country.trim()) e.country = 'Country is required';

    if (paymentMethod === 'card') {
      if (!form.cardNumber.trim()) e.cardNumber = 'Card number is required';
      if (!form.cardExpiry.trim()) e.cardExpiry = 'Expiry is required';
      if (!form.cardCvv.trim()) e.cardCvv = 'CVV is required';
      if (!form.cardName.trim()) e.cardName = 'Name on card is required';
    } else {
      if (!form.upiId.trim()) e.upiId = 'UPI ID is required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) {
      toast('Please fix the errors below.', 'error');
      return;
    }

    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));

    const orderId = generateOrderId();
    const order: Order = {
      id: orderId,
      date: new Date().toISOString(),
      items: [...items],
      subtotal,
      shipping,
      total,
      shippingDetails: {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        addressLine1: form.addressLine1,
        addressLine2: form.addressLine2 || undefined,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        country: form.country,
      },
      paymentMethod,
    };
    saveLastOrder(order);
    clearCart();
    toast('Order placed successfully!', 'success');
    router.replace(`/thank-you?orderId=${orderId}`);
  };

  if (items.length === 0 && !processing) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="text-clowd-muted">Redirecting to shop...</p>
        <Link href="/shop" className="mt-4 inline-block text-clowd-text underline">
          Go to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-3xl font-semibold text-clowd-text md:text-4xl">
        Checkout
      </h1>
      <p className="mt-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded px-3 py-2 inline-block">
        Demo checkout (no real payment)
      </p>

      <form onSubmit={handleSubmit} className="mt-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <section>
              <h2 className="text-lg font-semibold text-clowd-text">Shipping details</h2>
              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-clowd-text">Full name</label>
                  <input
                    id="fullName"
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                    aria-required
                    aria-invalid={!!errors.fullName}
                  />
                  {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-clowd-text">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                    aria-required
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-clowd-text">Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="10-digit mobile"
                    className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                    aria-required
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="addressLine1" className="block text-sm font-medium text-clowd-text">Address line 1</label>
                  <input
                    id="addressLine1"
                    value={form.addressLine1}
                    onChange={(e) => setForm((f) => ({ ...f, addressLine1: e.target.value }))}
                    className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                    aria-required
                    aria-invalid={!!errors.addressLine1}
                  />
                  {errors.addressLine1 && <p className="mt-1 text-sm text-red-600">{errors.addressLine1}</p>}
                </div>
                <div>
                  <label htmlFor="addressLine2" className="block text-sm font-medium text-clowd-text">Address line 2 (optional)</label>
                  <input
                    id="addressLine2"
                    value={form.addressLine2}
                    onChange={(e) => setForm((f) => ({ ...f, addressLine2: e.target.value }))}
                    className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-clowd-text">City</label>
                    <input
                      id="city"
                      value={form.city}
                      onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                      className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                      aria-required
                      aria-invalid={!!errors.city}
                    />
                    {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
                  </div>
                  <div>
                    <label htmlFor="state" className="block text-sm font-medium text-clowd-text">State</label>
                    <input
                      id="state"
                      value={form.state}
                      onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))}
                      className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                      aria-required
                      aria-invalid={!!errors.state}
                    />
                    {errors.state && <p className="mt-1 text-sm text-red-600">{errors.state}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pincode" className="block text-sm font-medium text-clowd-text">Pincode</label>
                    <input
                      id="pincode"
                      value={form.pincode}
                      onChange={(e) => setForm((f) => ({ ...f, pincode: e.target.value }))}
                      placeholder="6 digits"
                      maxLength={6}
                      className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                      aria-required
                      aria-invalid={!!errors.pincode}
                    />
                    {errors.pincode && <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>}
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-clowd-text">Country</label>
                    <input
                      id="country"
                      value={form.country}
                      onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                      className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                      aria-required
                    />
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-clowd-text">Payment (demo only)</h2>
              <div className="mt-4 flex gap-4">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="focus:ring-clowd-text"
                  />
                  <span className="text-clowd-text">Card</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="focus:ring-clowd-text"
                  />
                  <span className="text-clowd-text">UPI</span>
                </label>
              </div>
              {paymentMethod === 'card' && (
                <div className="mt-4 space-y-4">
                  <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-clowd-text">Card number</label>
                    <input
                      id="cardNumber"
                      value={form.cardNumber}
                      onChange={(e) => setForm((f) => ({ ...f, cardNumber: e.target.value }))}
                      placeholder="1234 5678 9012 3456"
                      className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                      aria-invalid={!!errors.cardNumber}
                    />
                    {errors.cardNumber && <p className="mt-1 text-sm text-red-600">{errors.cardNumber}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cardExpiry" className="block text-sm font-medium text-clowd-text">Expiry</label>
                      <input
                        id="cardExpiry"
                        value={form.cardExpiry}
                        onChange={(e) => setForm((f) => ({ ...f, cardExpiry: e.target.value }))}
                        placeholder="MM/YY"
                        className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                        aria-invalid={!!errors.cardExpiry}
                      />
                      {errors.cardExpiry && <p className="mt-1 text-sm text-red-600">{errors.cardExpiry}</p>}
                    </div>
                    <div>
                      <label htmlFor="cardCvv" className="block text-sm font-medium text-clowd-text">CVV</label>
                      <input
                        id="cardCvv"
                        type="password"
                        value={form.cardCvv}
                        onChange={(e) => setForm((f) => ({ ...f, cardCvv: e.target.value }))}
                        placeholder="123"
                        className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                        aria-invalid={!!errors.cardCvv}
                      />
                      {errors.cardCvv && <p className="mt-1 text-sm text-red-600">{errors.cardCvv}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cardName" className="block text-sm font-medium text-clowd-text">Name on card</label>
                    <input
                      id="cardName"
                      value={form.cardName}
                      onChange={(e) => setForm((f) => ({ ...f, cardName: e.target.value }))}
                      className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                      aria-invalid={!!errors.cardName}
                    />
                    {errors.cardName && <p className="mt-1 text-sm text-red-600">{errors.cardName}</p>}
                  </div>
                </div>
              )}
              {paymentMethod === 'upi' && (
                <div className="mt-4">
                  <label htmlFor="upiId" className="block text-sm font-medium text-clowd-text">UPI ID</label>
                  <input
                    id="upiId"
                    value={form.upiId}
                    onChange={(e) => setForm((f) => ({ ...f, upiId: e.target.value }))}
                    placeholder="name@upi"
                    className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
                    aria-invalid={!!errors.upiId}
                  />
                  {errors.upiId && <p className="mt-1 text-sm text-red-600">{errors.upiId}</p>}
                </div>
              )}
            </section>
          </div>

          <div>
            <section className="sticky top-24 rounded border border-clowd-border bg-clowd-bg p-6">
              <h2 className="text-lg font-semibold text-clowd-text">Order summary</h2>
              <ul className="mt-4 space-y-4">
                {items.map((item) => (
                  <li key={`${item.productId}-${item.size}`} className="flex gap-3">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-clowd-border">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="64px"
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
              <div className="mt-4 space-y-2 border-t border-clowd-border pt-4">
                <div className="flex justify-between text-clowd-text">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-clowd-text">
                  <span>Shipping</span>
                  <span>₹{shipping.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between font-semibold text-clowd-text">
                  <span>Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <button
                type="submit"
                disabled={processing}
                className="mt-6 w-full rounded bg-clowd-text py-3 font-medium text-white transition-colors hover:bg-clowd-text/90 disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
              >
                {processing ? 'Processing…' : 'Place order'}
              </button>
            </section>
          </div>
        </div>
      </form>
    </div>
  );
}
