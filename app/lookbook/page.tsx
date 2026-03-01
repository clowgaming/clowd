'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const lookbookImages = [
  { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80', alt: 'Look 1' },
  { src: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80', alt: 'Look 2' },
  { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80', alt: 'Look 3' },
  { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80', alt: 'Look 4' },
  { src: 'https://images.unsplash.com/photo-1558769132-cb1aea3c4f2d?w=800&q=80', alt: 'Look 5' },
  { src: 'https://images.unsplash.com/photo-1503341504251-dff43586d1e4?w=800&q=80', alt: 'Look 6' },
  { src: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', alt: 'Look 7' },
  { src: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80', alt: 'Look 8' },
  { src: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80', alt: 'Look 9' },
];

export default function LookbookPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (lightboxIndex == null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i === null ? null : (i - 1 + lookbookImages.length) % lookbookImages.length));
      if (e.key === 'ArrowRight')
        setLightboxIndex((i) => (i === null ? null : (i + 1) % lookbookImages.length));
    };
    document.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', key);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-3xl font-semibold text-clowd-text md:text-4xl">
        Lookbook
      </h1>
      <p className="mt-2 text-clowd-muted">
        Styling ideas and campaign visuals.
      </p>

      <ul
        ref={listRef}
        className="mt-10 columns-2 gap-4 md:columns-3 lg:columns-4"
        role="list"
      >
        {lookbookImages.map((img, i) => (
          <li key={i} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setLightboxIndex(i)}
              className="group relative block w-full overflow-hidden rounded focus:outline-none focus:ring-2 focus:ring-clowd-text focus:ring-offset-2"
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80"
              onClick={() => setLightboxIndex(null)}
              aria-hidden
            />
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
              aria-label="Image lightbox"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Close lightbox"
              >
                <span className="text-xl">×</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + lookbookImages.length) % lookbookImages.length
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Previous image"
              >
                ←
              </button>
              <motion.div
                initial={reducedMotion ? {} : { opacity: 0, scale: 0.98 }}
                animate={reducedMotion ? {} : { opacity: 1, scale: 1 }}
                exit={reducedMotion ? {} : { opacity: 0, scale: 0.98 }}
                className="relative max-h-[90vh] max-w-4xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={lookbookImages[lightboxIndex]!.src}
                  alt={lookbookImages[lightboxIndex]!.alt}
                  width={800}
                  height={1067}
                  className="max-h-[90vh] w-auto object-contain"
                />
              </motion.div>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % lookbookImages.length)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Next image"
              >
                →
              </button>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
