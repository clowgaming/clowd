'use client';

import type { Product } from '@/types';
import { ProductCard } from './ProductCard';

type ProductGridProps = {
  products: Product[];
  priorityFirst?: number;
  showQuickView?: boolean;
};

export function ProductGrid({
  products,
  priorityFirst = 0,
  showQuickView = false,
}: ProductGridProps) {
  return (
    <ul
      className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4"
      role="list"
    >
      {products.map((product, i) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            priority={i < priorityFirst}
            showQuickView={showQuickView}
          />
        </li>
      ))}
    </ul>
  );
}
