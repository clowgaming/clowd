import type { Product } from '@/types';

// Unsplash streetwear / minimal fashion images (free to use, hotlink allowed)
const BASE = 'https://images.unsplash.com';

export const products: Product[] = [
  {
    id: '1',
    slug: 'clowd-oversized-tee',
    name: 'Clowd Oversized Tee',
    price: 999,
    description: 'Relaxed fit oversized tee in premium cotton. Minimal branding, maximum comfort. A staple for every streetwear rotation.',
    material: '100% Combed Cotton, 220 GSM',
    shipping: 'Delivery in 5-7 business days. Free shipping on orders above ₹1499.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Grey'],
    images: [
      `${BASE}/photo-1521572163474-6864f9cf17ab?w=800&q=80`,
      `${BASE}/photo-1503341504251-dff43586d1e4?w=800&q=80`,
    ],
    category: 'Tops',
    featured: true,
  },
  {
    id: '2',
    slug: 'clowd-boxy-hoodie',
    name: 'Clowd Boxy Hoodie',
    price: 1999,
    description: 'Boxy silhouette hoodie with heavyweight fleece. Drop shoulders, kangaroo pocket. Built for layering.',
    material: '380 GSM Fleece, 80% Cotton / 20% Polyester',
    shipping: 'Delivery in 5-7 business days. Free shipping on orders above ₹1499.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Grey'],
    images: [
      `${BASE}/photo-1556821840-3a63f95609a7?w=800&q=80`,
      `${BASE}/photo-1578768079052-aa76e52d2d3e?w=800&q=80`,
    ],
    category: 'Tops',
    featured: true,
  },
  {
    id: '3',
    slug: 'clowd-cargo-pants',
    name: 'Clowd Cargo Pants',
    price: 1799,
    description: 'Utility cargo pants with multiple pockets. Loose fit, durable twill. Street-ready.',
    material: 'Cotton Twill, 280 GSM',
    shipping: 'Delivery in 5-7 business days. Free shipping on orders above ₹1499.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Grey'],
    images: [
      `${BASE}/photo-1624378439575-d8705ad7ae80?w=800&q=80`,
      `${BASE}/photo-1594938298603-c8148c4dae35?w=800&q=80`,
    ],
    category: 'Bottoms',
    featured: true,
  },
  {
    id: '4',
    slug: 'clowd-cap',
    name: 'Clowd Cap',
    price: 699,
    description: 'Structured cap with embroidered logo. One size fits most.',
    material: 'Cotton Twill, Metal Buckle',
    shipping: 'Delivery in 5-7 business days. Free shipping on orders above ₹1499.',
    sizes: ['One Size'],
    colors: ['Black', 'White', 'Grey'],
    images: [
      `${BASE}/photo-1588850561407-ed78c282e89b?w=800&q=80`,
      `${BASE}/photo-1575428652377-a2d80e2277fc?w=800&q=80`,
    ],
    category: 'Accessories',
    featured: true,
  },
  {
    id: '5',
    slug: 'clowd-minimal-jacket',
    name: 'Clowd Minimal Jacket',
    price: 2499,
    description: 'Clean minimal jacket. Water-resistant finish, hidden zip. Versatile layering piece.',
    material: 'Poly-Cotton Poplin with DWR',
    shipping: 'Delivery in 5-7 business days. Free shipping on orders above ₹1499.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Grey'],
    images: [
      `${BASE}/photo-1591047139829-d91aecb6caea?w=800&q=80`,
      `${BASE}/photo-1544022613-e87ca75a784a?w=800&q=80`,
    ],
    category: 'Outerwear',
    featured: false,
    newDrop: true,
  },
  {
    id: '6',
    slug: 'clowd-socks-pack',
    name: 'Clowd Socks Pack',
    price: 399,
    description: 'Pack of 3 crew socks. Breathable, durable. Essential basics.',
    material: 'Combed Cotton Blend',
    shipping: 'Delivery in 5-7 business days. Free shipping on orders above ₹1499.',
    sizes: ['One Size'],
    colors: ['Black', 'White', 'Grey'],
    images: [
      `${BASE}/photo-1586355264022-a2ec4c476b30?w=800&q=80`,
    ],
    category: 'Accessories',
    featured: false,
  },
  {
    id: '7',
    slug: 'clowd-tote-bag',
    name: 'Clowd Tote Bag',
    price: 499,
    description: 'Canvas tote with minimal branding. Spacious, sturdy. Everyday carry.',
    material: '12 oz Cotton Canvas',
    shipping: 'Delivery in 5-7 business days. Free shipping on orders above ₹1499.',
    sizes: ['One Size'],
    colors: ['Black', 'White', 'Grey'],
    images: [
      `${BASE}/photo-1544816155-12df9643f363?w=800&q=80`,
    ],
    category: 'Accessories',
    featured: false,
  },
  {
    id: '8',
    slug: 'clowd-shorts',
    name: 'Clowd Shorts',
    price: 899,
    description: 'Relaxed fit shorts. Mid-thigh length, side pockets. Summer staple.',
    material: 'Cotton Poplin, 180 GSM',
    shipping: 'Delivery in 5-7 business days. Free shipping on orders above ₹1499.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Grey'],
    images: [
      `${BASE}/photo-1591195853828-11db59e44f6b?w=800&q=80`,
    ],
    category: 'Bottoms',
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getNewDropProducts(): Product[] {
  return products.filter((p) => p.newDrop);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
