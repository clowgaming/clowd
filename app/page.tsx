import Link from 'next/link';
import Image from 'next/image';
import { getFeaturedProducts } from '@/lib/products';
import { ProductGrid } from '@/components/ProductGrid';
import { NewsletterForm } from '@/components/NewsletterForm';

const heroImage =
  'https://images.unsplash.com/photo-1558769132-cb1aea3c4f2d?w=1200&q=80';
const lookbookImages = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
];

const whyCards = [
  {
    title: 'Fabric',
    body: 'Premium materials only. From heavyweight fleece to combed cotton, every piece is built to last.',
  },
  {
    title: 'Fit',
    body: 'Designed for real life. Oversized where it matters, clean lines everywhere.',
  },
  {
    title: 'Limited Drops',
    body: 'No mass production. Small batches, restocks when it makes sense.',
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <section className="relative border-b border-clowd-border">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
          <h1 className="text-4xl font-bold tracking-tight text-clowd-text md:text-6xl lg:text-7xl">
            CLOWD
          </h1>
          <p className="mt-4 text-lg text-clowd-muted md:text-xl">
            Street. Clean. Clowd.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/new-drop"
              className="inline-flex items-center justify-center rounded bg-clowd-text px-6 py-3 font-medium text-white transition-colors hover:bg-clowd-text/90 focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
            >
              Shop New Drop
            </Link>
            <Link
              href="/lookbook"
              className="inline-flex items-center justify-center rounded border border-clowd-text px-6 py-3 font-medium text-clowd-text transition-colors hover:bg-clowd-border focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
            >
              Explore Lookbook
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <h2 className="text-2xl font-semibold text-clowd-text md:text-3xl">
          Featured
        </h2>
        <div className="mt-8">
          <ProductGrid products={featured} priorityFirst={4} showQuickView />
        </div>
      </section>

      <section className="border-y border-clowd-border bg-clowd-bg">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
          <h2 className="text-2xl font-semibold text-clowd-text md:text-3xl">
            Why Clowd
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {whyCards.map((card) => (
              <div
                key={card.title}
                className="border border-clowd-border bg-clowd-bg p-6"
              >
                <h3 className="text-lg font-semibold text-clowd-text">
                  {card.title}
                </h3>
                <p className="mt-2 text-clowd-muted">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <h2 className="text-2xl font-semibold text-clowd-text md:text-3xl">
          Lookbook
        </h2>
        <Link
          href="/lookbook"
          className="mt-6 grid grid-cols-3 gap-2 md:gap-4"
          aria-label="View full lookbook"
        >
          {lookbookImages.map((src, i) => (
            <div
              key={i}
              className="group relative aspect-[3/4] overflow-hidden rounded bg-clowd-border"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 768px) 33vw, 300px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </Link>
      </section>

      <section className="border-t border-clowd-border bg-clowd-bg">
        <div className="mx-auto max-w-xl px-4 py-16 md:px-6 md:py-20">
          <h2 className="text-2xl font-semibold text-clowd-text">
            Stay in the loop
          </h2>
          <p className="mt-2 text-clowd-muted">
            New drops, restocks, and nothing else. No spam.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
