import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Clowd',
  description: 'Get in touch with Clowd. Questions or feedback.',
  openGraph: { title: 'Contact | Clowd' },
  twitter: { card: 'summary', title: 'Contact | Clowd' },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
