/* =========================================================
   SALLATY – CART (saved in the browser with localStorage)
   ========================================================= */
const round2 = n => Math.round(n * 100) / 100;
const DELIVERY_RULES = Object.assign({ FEE: 0, FREE_THRESHOLD: 0 }, (typeof CONFIG !== "undefined" && CONFIG.DELIVERY) || {});
// Free delivery when the subtotal reaches the threshold; otherwise the normal fee.
const deliveryFor = sub => (sub <= 0 || round2(sub) >= DELIVERY_RULES.FREE_THRESHOLD ? 0 : DELIVERY_RULES.FEE);
// How much more the customer needs to add to unlock free delivery (0 = unlocked)
const amountToFree = sub => Math.max(0, round2(DELIVERY_RULES.FREE_THRESHOLD - sub));

const Cart = (() => {
  const KEY = "sallaty_cart_v1";
  let items = load();

  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(data) ? data : [];
    } catch (e) { return []; }
  }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* private mode */ }
    document.dispatchEvent(new CustomEvent("cart:change"));
  }

  const findProduct = id => PRODUCTS.find(p => p.id === id);

  function makeKey(id, variants) {
    const v = Object.keys(variants || {}).sort().map(k => `${k}:${variants[k]}`).join(",");
    return `${id}|${v}`;
  }


  // Keep several open tabs in sync
  window.addEventListener("storage", e => {
    if (e.key === KEY) { items = load(); document.dispatchEvent(new CustomEvent("cart:change")); }
  });

  return {
    // Remove items whose product no longer exists (called after products load)
    prune() {
      const before = items.length;
      items = items.filter(i => findProduct(i.id) && i.qty > 0);
      if (items.length !== before) persist();
    },
    add(id, qty = 1, variants = {}) {
      const key = makeKey(id, variants);
      const existing = items.find(i => i.key === key);
      if (existing) existing.qty = Math.min(99, existing.qty + qty);
      else items.push({ key, id, qty: Math.min(99, qty), variants });
      persist();
    },
    setQty(key, qty) {
      const it = items.find(i => i.key === key);
      if (!it) return;
      if (qty <= 0) items = items.filter(i => i.key !== key);
      else it.qty = Math.min(99, qty);
      persist();
    },
    remove(key) { items = items.filter(i => i.key !== key); persist(); },
    clear() { items = []; persist(); },
    count() { return items.reduce((s, i) => s + i.qty, 0); },
    lines() {
      return items
        .map(i => {
          const product = findProduct(i.id);
          return product ? { ...i, product, lineTotal: product.price * i.qty } : null;
        })
        .filter(Boolean);
    },
    subtotal() { return round2(this.lines().reduce((s, l) => s + l.lineTotal, 0)); },
    // Delivery fee, total and free-delivery progress (rules in CONFIG.DELIVERY)
    delivery(sub = this.subtotal()) { return deliveryFor(sub); },
    total(sub = this.subtotal()) { return round2(sub + deliveryFor(sub)); },
    savings() {
      return this.lines().reduce((s, l) =>
        s + (l.product.oldPrice > l.product.price ? (l.product.oldPrice - l.product.price) * l.qty : 0), 0);
    }
  };
})();
