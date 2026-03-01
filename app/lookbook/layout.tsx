import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lookbook | Clowd',
  description: 'Clowd lookbook. Styling ideas and campaign visuals.',
  openGraph: { title: 'Lookbook | Clowd' },
  twitter: { card: 'summary_large_image', title: 'Lookbook | Clowd' },
};

export default function LookbookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
