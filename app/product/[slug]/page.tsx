import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProductBySlug, getRelatedProducts, products } from '@/lib/products';
import { Accordion } from '@/components/Accordion';
import { AddToCartSection } from '@/components/AddToCartSection';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product | Clowd' };
  return {
    title: `${product.name} | Clowd`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images.length ? [product.images[0]] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded bg-clowd-border">
            <Image
              src={product.images[0]!}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded bg-clowd-border"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-clowd-text md:text-3xl">
            {product.name}
          </h1>
          <p className="mt-2 text-xl text-clowd-muted">
            ₹{product.price.toLocaleString('en-IN')}
          </p>

          <AddToCartSection product={product} />

          <div className="mt-10">
            <Accordion
              items={[
                {
                  id: 'desc',
                  title: 'Description',
                  content: <p>{product.description}</p>,
                },
                {
                  id: 'material',
                  title: 'Material',
                  content: <p>{product.material}</p>,
                },
                {
                  id: 'shipping',
                  title: 'Shipping',
                  content: <p>{product.shipping}</p>,
                },
              ]}
            />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-clowd-border pt-12">
          <h2 className="text-xl font-semibold text-clowd-text">
            You may also like
          </h2>
          <ul
            className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4"
            role="list"
          >
            {related.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/product/${p.slug}`}
                  className="group block focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded bg-clowd-border">
                    <Image
                      src={p.images[0]!}
                      alt={p.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 font-medium text-clowd-text">{p.name}</p>
                  <p className="text-clowd-muted">
                    ₹{p.price.toLocaleString('en-IN')}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
