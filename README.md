# Clowd – Street. Clean. Clowd.

Production-ready Next.js 14 (App Router) website for the Clowd streetwear brand.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for subtle animations (respects `prefers-reduced-motion`)
- **Zustand** for cart state + `localStorage` persistence
- **Next/Image** for all images

## Run locally

```bash
cd clowd
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Optional: download images to `/public`

Product and lookbook images use Unsplash URLs by default (no upload required). To cache them locally:

```bash
node scripts/download-images.js
```

Images will be saved under `public/images/`. You can then point product data to `/images/...` if you prefer local assets.

## Folder structure

```
clowd/
├── app/
│   ├── layout.tsx           # Root layout, Navbar, Footer, Toast
│   ├── page.tsx             # Home
│   ├── globals.css
│   ├── shop/
│   │   ├── layout.tsx
│   │   └── page.tsx         # Shop + filters + sort
│   ├── product/[slug]/
│   │   └── page.tsx         # Product detail + accordion + related
│   ├── new-drop/
│   │   ├── page.tsx         # Countdown + drop highlights
│   │   └── NewDropContent.tsx
│   ├── lookbook/
│   │   ├── layout.tsx
│   │   └── page.tsx         # Masonry gallery + lightbox
│   ├── about/
│   │   └── page.tsx         # Brand story + values
│   ├── contact/
│   │   └── page.tsx         # Contact form + validation
│   ├── checkout/
│   │   ├── layout.tsx
│   │   └── page.tsx         # Order summary, shipping, payment demo
│   └── thank-you/
│       ├── layout.tsx
│       └── page.tsx         # Order confirmation from localStorage
├── components/
│   ├── Navbar.tsx           # Sticky nav + cart icon + count
│   ├── Footer.tsx           # Links + social + copyright
│   ├── CartDrawer.tsx       # Slide-in cart, checkout CTA
│   ├── Toast.tsx            # Toast notifications
│   ├── Modal.tsx            # Accessible modal
│   ├── Accordion.tsx        # Description / Material / Shipping
│   ├── ProductCard.tsx      # Image, name, price, quick add + quick view
│   ├── ProductGrid.tsx
│   ├── Filters.tsx          # Size, color, price, sort
│   ├── AddToCartSection.tsx  # Product page add to cart
│   └── NewsletterForm.tsx    # Home newsletter
├── lib/
│   ├── products.ts          # Product data (TS)
│   ├── cart-store.ts        # Zustand cart + persist
│   ├── toast.ts             # Toast store
│   └── order.ts             # Order ID, save/load last order
├── types/
│   └── index.ts             # Product, CartItem, Order
├── scripts/
│   └── download-images.js   # Optional image download
├── package.json
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

## Checklist

- **Add to cart** – Works from product cards (size + add) and product detail page.
- **Cart drawer + count** – Opens from nav; shows item count; checkout button disabled when empty and does not navigate.
- **Shop filters + sorting** – Size, color, price range, sort (newest, price low/high).
- **Product pages** – Gallery, size, quantity, add to cart, accordion (Description, Material, Shipping), “You may also like.”
- **Checkout** – Order summary, shipping form (name, email, phone, address, city, state, pincode, country), payment demo (Card / UPI), validation (required, email, 6-digit pincode, Indian phone), “Demo checkout” text, Place order (disabled while processing), 1–2s simulation, order saved to `clowd_last_order`, cart cleared, redirect to thank-you.
- **Thank-you page** – Reads `clowd_last_order`; empty state + “Back to Shop” if none; order details, items, total, “Continue shopping”, “View Lookbook”, “Print / Download receipt” (window.print()).
- **Cart empty at checkout** – Redirect to `/shop` with toast.
- **All routes** – `/`, `/shop`, `/product/[slug]`, `/new-drop`, `/lookbook`, `/about`, `/contact`, `/checkout`, `/thank-you`.
- **SEO** – Per-page metadata, OpenGraph, Twitter cards, one H1 per page, alt text.
- **Accessibility** – Semantic HTML, aria labels, focus trap and ESC in modal/drawer, keyboard navigation.
- **npm run build** – Succeeds (run after `npm install`).

## Design

- **Theme** – White background (#FFFFFF), near-black text (#111111), minimal streetwear.
- **Micro-interactions** – Hover states, smooth transitions; respects `prefers-reduced-motion`.
- **Mobile-first** – Responsive layout across breakpoints.

## Security (demo)

- No real payment processing (no Stripe/Razorpay, no secret keys).
- Checkout is simulation only; full UX and state flow are implemented.
