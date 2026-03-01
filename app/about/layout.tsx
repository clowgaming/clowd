import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Clowd',
  description: 'Clowd brand story and values. Premium streetwear, minimal design.',
  openGraph: { title: 'About | Clowd' },
  twitter: { card: 'summary', title: 'About | Clowd' },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
