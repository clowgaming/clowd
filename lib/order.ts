export const LOADING_ORDER_ID = 'LOADING';

export function generateOrderId(): string {
  return `CLW-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export function saveLastOrder(order: object): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('clowd_last_order', JSON.stringify(order));
}

export function getLastOrder(): object | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem('clowd_last_order');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
