'use client';

import { useMemo, useState } from 'react';
import { products } from '@/lib/products';
import { ProductGrid } from '@/components/ProductGrid';
import {
  Filters,
  filterAndSortProducts,
  type FilterState,
  type SortOption,
} from '@/components/Filters';

const defaultFilter: FilterState = {
  size: [],
  color: [],
  priceMin: null,
  priceMax: null,
};

export default function ShopPage() {
  const [filter, setFilter] = useState<FilterState>(defaultFilter);
  const [sort, setSort] = useState<SortOption>('newest');

  const filtered = useMemo(
    () => filterAndSortProducts(products, filter, sort),
    [filter, sort]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-3xl font-semibold text-clowd-text md:text-4xl">
        Shop
      </h1>
      <p className="mt-2 text-clowd-muted">
        All pieces. Filter by size, color, and price.
      </p>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-56">
          <Filters
            products={products}
            filter={filter}
            sort={sort}
            onFilterChange={setFilter}
            onSortChange={setSort}
          />
        </aside>
        <div className="min-w-0 flex-1">
          <ProductGrid products={filtered} showQuickView />
          {filtered.length === 0 && (
            <p className="py-12 text-center text-clowd-muted">
              No products match your filters. Try adjusting them.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
