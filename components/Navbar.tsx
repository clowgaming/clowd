'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useCartStore } from '@/lib/cart-store';
import { CartDrawer } from './CartDrawer';

const navLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/new-drop', label: 'New Drop' },
  { href: '/lookbook', label: 'Lookbook' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const count = useCartStore((s) => s.getCount());
  const reducedMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b border-clowd-border bg-clowd-bg/95 backdrop-blur supports-[backdrop-filter]:bg-clowd-bg/90"
        role="banner"
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-clowd-text focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
          >
            Clowd
          </Link>

          <ul className="hidden items-center gap-8 md:flex" role="list">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2 ${
                    pathname === href
                      ? 'text-clowd-text'
                      : 'text-clowd-muted hover:text-clowd-text'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative rounded p-2 text-clowd-text transition-colors hover:bg-clowd-border focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
              aria-label={`Open cart${mounted && count > 0 ? `, ${count} items` : ''}`}
            >
              <CartIcon />
              {mounted && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-clowd-text text-[10px] font-medium text-white">
                  {count > 99 ? '99+' : count}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
