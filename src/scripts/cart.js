const KEY = 'darthub-cart-v1';

export function getCart() {
  try { const c = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(c) ? c : []; }
  catch { return []; }
}
export function saveCart(cart) {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
  refreshCount();
}
export function addToCart(id, variant, qty = 1) {
  const cart = getCart();
  const line = cart.find((l) => l.id === id && l.variant === variant);
  if (line) line.qty = Math.min(line.qty + qty, 10); else cart.push({ id, variant, qty });
  saveCart(cart);
}
export function setQty(id, variant, qty) {
  let cart = getCart();
  if (qty <= 0) cart = cart.filter((l) => !(l.id === id && l.variant === variant));
  else { const l = cart.find((l) => l.id === id && l.variant === variant); if (l) l.qty = Math.min(qty, 10); }
  saveCart(cart);
}
export function clearCart() { saveCart([]); }
export function refreshCount() {
  const n = getCart().reduce((s, l) => s + l.qty, 0);
  document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = n; el.dataset.n = n; });
}
