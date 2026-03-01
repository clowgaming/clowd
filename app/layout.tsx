import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ToastContainer } from '@/components/Toast';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Clowd – Street. Clean. Clowd.',
  description:
    'Premium streetwear. Minimal design, quality fabric, limited drops. Shop tees, hoodies, cargos, and more.',
  openGraph: {
    title: 'Clowd – Street. Clean. Clowd.',
    description: 'Premium streetwear. Minimal design, quality fabric, limited drops.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clowd – Street. Clean. Clowd.',
    description: 'Premium streetwear. Minimal design, quality fabric, limited drops.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ToastContainer />
      </body>
    </html>
  );
}
