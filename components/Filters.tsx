'use client';

import type { Product } from '@/types';

export type SortOption = 'newest' | 'price-asc' | 'price-desc';
export type FilterState = {
  size: string[];
  color: string[];
  priceMin: number | null;
  priceMax: number | null;
};

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const SIZES = ['S', 'M', 'L', 'XL', 'One Size'];
const COLORS = ['Black', 'White', 'Grey'];

type FiltersProps = {
  products: Product[];
  filter: FilterState;
  sort: SortOption;
  onFilterChange: (f: FilterState) => void;
  onSortChange: (s: SortOption) => void;
};

export function Filters({
  products,
  filter,
  sort,
  onFilterChange,
  onSortChange,
}: FiltersProps) {
  const priceRange = getPriceRange(products);
  const toggleSize = (s: string) => {
    const next = filter.size.includes(s)
      ? filter.size.filter((x) => x !== s)
      : [...filter.size, s];
    onFilterChange({ ...filter, size: next });
  };
  const toggleColor = (c: string) => {
    const next = filter.color.includes(c)
      ? filter.color.filter((x) => x !== c)
      : [...filter.color, c];
    onFilterChange({ ...filter, color: next });
  };

  return (
    <div className="space-y-6 border-b border-clowd-border pb-6">
      <div>
        <label className="block text-sm font-medium text-clowd-text">Sort</label>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="mt-1 w-full max-w-xs rounded border border-clowd-border bg-clowd-bg px-3 py-2 text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <span className="block text-sm font-medium text-clowd-text">Size</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggleSize(s)}
              className={`rounded border px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-clowd-text ${
                filter.size.includes(s)
                  ? 'border-clowd-text bg-clowd-text text-white'
                  : 'border-clowd-border bg-clowd-bg text-clowd-text hover:border-clowd-text'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-clowd-text">Color</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => toggleColor(c)}
              className={`rounded border px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-clowd-text ${
                filter.color.includes(c)
                  ? 'border-clowd-text bg-clowd-text text-white'
                  : 'border-clowd-border bg-clowd-bg text-clowd-text hover:border-clowd-text'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-clowd-text">
          Price range
        </span>
        <div className="mt-2 flex items-center gap-2">
          <input
            type="number"
            min={priceRange.min}
            max={priceRange.max}
            placeholder="Min"
            value={filter.priceMin ?? ''}
            onChange={(e) =>
              onFilterChange({
                ...filter,
                priceMin: e.target.value ? Number(e.target.value) : null,
              })
            }
            className="w-24 rounded border border-clowd-border bg-clowd-bg px-2 py-1.5 text-sm text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
            aria-label="Minimum price"
          />
          <span className="text-clowd-muted">–</span>
          <input
            type="number"
            min={priceRange.min}
            max={priceRange.max}
            placeholder="Max"
            value={filter.priceMax ?? ''}
            onChange={(e) =>
              onFilterChange({
                ...filter,
                priceMax: e.target.value ? Number(e.target.value) : null,
              })
            }
            className="w-24 rounded border border-clowd-border bg-clowd-bg px-2 py-1.5 text-sm text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text"
            aria-label="Maximum price"
          />
        </div>
      </div>
    </div>
  );
}

function getPriceRange(products: Product[]): { min: number; max: number } {
  if (products.length === 0) return { min: 0, max: 10000 };
  const prices = products.map((p) => p.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function filterAndSortProducts(
  products: Product[],
  filter: FilterState,
  sort: SortOption
): Product[] {
  let result = [...products];

  if (filter.size.length > 0) {
    result = result.filter((p) =>
      p.sizes.some((s) => filter.size.includes(s))
    );
  }
  if (filter.color.length > 0) {
    result = result.filter((p) =>
      p.colors.some((c) => filter.color.includes(c))
    );
  }
  if (filter.priceMin != null) {
    result = result.filter((p) => p.price >= filter.priceMin!);
  }
  if (filter.priceMax != null) {
    result = result.filter((p) => p.price <= filter.priceMax!);
  }

  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'newest') result = result; // keep order from data

  return result;
}
