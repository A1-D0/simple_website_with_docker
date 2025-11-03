// Simple API client that points to your backend.
// Uses VITE_API_BASE (e.g., http://localhost:4000). Falls back if missing.
const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

// Helper for JSON fetch with cookies (for auth)
async function jfetch(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, {
    credentials: 'include',              // send/receive httpOnly cookie
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    ...opts,
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => '');
    throw new Error(msg || `Request failed: ${res.status}`);
  }
  return res.headers.get('content-type')?.includes('application/json')
    ? res.json()
    : res.text();
}

export const api = {
  // PRODUCTS
  async listProducts({ page = 1, limit = 12 } = {}) {
    return jfetch(`/products?page=${page}&limit=${limit}`);
  },
  async getProduct(idOrSlug) {
    return jfetch(`/products/${idOrSlug}`);
  },

  // AUTH
  async signup({ email, password }) {
    return jfetch('/auth/signup', { method: 'POST', body: JSON.stringify({ email, password }) });
  },
  async login({ email, password }) {
    return jfetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  },
  async me() {
    return jfetch('/auth/me');
  },
  async logout() {
    return jfetch('/auth/logout', { method: 'POST' });
  },

  // CHECKOUT (demo; requires auth)
  async checkout({ items }) {
    return jfetch('/checkout', { method: 'POST', body: JSON.stringify({ items }) });
  },
};

