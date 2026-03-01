'use client';

import { useState } from 'react';
import { useCartStore } from '@/lib/cart-store';
import { useToastStore } from '@/lib/toast';
import type { Product } from '@/types';

type Props = { product: Product };

export function AddToCartSection({ product }: Props) {
  const [size, setSize] = useState(product.sizes[0] ?? '');
  const [qty, setQty] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const toast = useToastStore((s) => s.add);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      size,
      quantity: qty,
      image: product.images[0] ?? '',
    });
    toast('Added to cart', 'success');
  };

  return (
    <div className="mt-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-clowd-text">
          Size
        </label>
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="mt-1 w-full max-w-xs rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
          aria-label="Select size"
        >
          {product.sizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-clowd-text">
          Quantity
        </label>
        <input
          type="number"
          min={1}
          max={10}
          value={qty}
          onChange={(e) => setQty(Math.max(1, Math.min(10, Number(e.target.value) || 1)))}
          className="mt-1 w-24 rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
          aria-label="Quantity"
        />
      </div>
      <button
        type="button"
        onClick={handleAdd}
        className="w-full max-w-xs rounded bg-clowd-text py-3 font-medium text-white transition-colors hover:bg-clowd-text/90 focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
      >
        Add to cart
      </button>
    </div>
  );
}
