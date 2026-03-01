export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  description: string;
  material: string;
  shipping: string;
  sizes: string[];
  colors: string[];
  images: string[];
  category: string;
  featured?: boolean;
  newDrop?: boolean;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
};

export type Order = {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingDetails: {
    fullName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  paymentMethod: 'card' | 'upi';
};
