import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop | Clowd',
  description: 'Shop Clowd streetwear. Tees, hoodies, cargos, caps, and more. Filter by size, color, and price.',
  openGraph: { title: 'Shop | Clowd', description: 'Shop Clowd streetwear. Tees, hoodies, cargos, caps, and more.' },
  twitter: { card: 'summary_large_image', title: 'Shop | Clowd' },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
