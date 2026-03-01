import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thank You | Clowd',
  description: 'Your order is confirmed. Thank you for shopping with Clowd.',
  robots: 'noindex, nofollow',
};

export default function ThankYouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
