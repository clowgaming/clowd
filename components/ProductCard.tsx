'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import type { Product } from '@/types';
import { useCartStore } from '@/lib/cart-store';
import { useToastStore } from '@/lib/toast';
import { Modal } from './Modal';

type ProductCardProps = {
  product: Product;
  priority?: boolean;
  showQuickView?: boolean;
};

export function ProductCard({
  product,
  priority = false,
  showQuickView = false,
}: ProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? '');
  const addItem = useCartStore((s) => s.addItem);
  const toast = useToastStore((s) => s.add);
  const reducedMotion = useReducedMotion();

  const imageSrc = product.images[0] ?? '';

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      size: selectedSize,
      quantity: 1,
      image: imageSrc,
    });
    toast('Added to cart', 'success');
  };

  return (
    <>
      <motion.article
        initial={reducedMotion ? {} : { opacity: 0, y: 8 }}
        whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 0.3 }}
        className="group"
      >
        <Link
          href={`/product/${product.slug}`}
          className="block overflow-hidden rounded focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
        >
          <div className="relative aspect-[3/4] bg-clowd-border">
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              priority={priority}
            />
          </div>
        </Link>
        <div className="mt-3">
          <Link
            href={`/product/${product.slug}`}
            className="font-medium text-clowd-text hover:underline focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-clowd-muted">₹{product.price.toLocaleString('en-IN')}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {showQuickView && (
              <button
                type="button"
                onClick={() => setQuickViewOpen(true)}
                className="text-sm text-clowd-muted underline hover:text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
              >
                Quick view
              </button>
            )}
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="rounded border border-clowd-border bg-clowd-bg px-2 py-1 text-sm text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
              aria-label="Select size"
            >
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAddToCart}
              className="rounded border border-clowd-text bg-clowd-bg px-3 py-1 text-sm font-medium text-clowd-text transition-colors hover:bg-clowd-text hover:text-white focus:outline-none focus:ring-2 focus:ring-clowd-text"
            >
              Add to cart
            </button>
          </div>
        </div>
      </motion.article>

      {showQuickView && (
        <Modal
          open={quickViewOpen}
          onClose={() => setQuickViewOpen(false)}
          title={product.name}
        >
          <div className="space-y-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded bg-clowd-border">
              <Image
                src={imageSrc}
                alt={product.name}
                fill
                sizes="400px"
                className="object-cover"
              />
            </div>
            <p className="text-clowd-muted">{product.description}</p>
            <p className="font-medium text-clowd-text">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            <div>
              <label className="text-sm font-medium text-clowd-text">Size</label>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="mt-1 w-full rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
              >
                {product.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  handleAddToCart();
                  setQuickViewOpen(false);
                }}
                className="flex-1 rounded bg-clowd-text py-2 font-medium text-white hover:bg-clowd-text/90 focus:outline-none focus:ring-2 focus:ring-clowd-text"
              >
                Add to cart
              </button>
              <Link
                href={`/product/${product.slug}`}
                onClick={() => setQuickViewOpen(false)}
                className="rounded border border-clowd-text py-2 px-4 font-medium text-clowd-text hover:bg-clowd-border focus:outline-none focus:ring-2 focus:ring-clowd-text"
              >
                View full details
              </Link>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
