import type { Metadata } from 'next';
import { NewDropContent } from './NewDropContent';
import { getNewDropProducts } from '@/lib/products';
import { ProductGrid } from '@/components/ProductGrid';

export const metadata: Metadata = {
  title: 'New Drop | Clowd',
  description: 'Latest drop from Clowd. Limited pieces, premium streetwear.',
  openGraph: { title: 'New Drop | Clowd' },
  twitter: { card: 'summary_large_image', title: 'New Drop | Clowd' },
};

// Placeholder: drop date (e.g. next month)
const DROP_DATE = new Date();
DROP_DATE.setMonth(DROP_DATE.getMonth() + 1);
DROP_DATE.setHours(12, 0, 0, 0);

export default function NewDropPage() {
  const newDropProducts = getNewDropProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-3xl font-semibold text-clowd-text md:text-4xl">
        New Drop
      </h1>
      <p className="mt-2 text-clowd-muted">
        Next drop countdown. Be ready.
      </p>

      <NewDropContent targetDate={DROP_DATE} />

      <section className="mt-16">
        <h2 className="text-xl font-semibold text-clowd-text">
          Drop highlights
        </h2>
        {newDropProducts.length > 0 ? (
          <div className="mt-6">
            <ProductGrid products={newDropProducts} />
          </div>
        ) : (
          <p className="mt-4 text-clowd-muted">
            More pieces coming with the next drop.
          </p>
        )}
      </section>
    </div>
  );
}
