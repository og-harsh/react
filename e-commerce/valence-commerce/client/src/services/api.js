export const TOKEN_STORAGE_KEY = 'valence_auth_token';

const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

export class ApiClientError extends Error {
  constructor(message, status = 500, details = null, data = null) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.details = details;
    this.data = data;
  }
}

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota/access errors
  }
}

function buildQueryString(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      qs.set(key, String(value));
    }
  });
  const encoded = qs.toString();
  return encoded ? `?${encoded}` : '';
}

export async function apiRequest(endpoint, options = {}) {
  const { method = 'GET', body, headers = {}, token, signal } = options;
  const authToken = token !== undefined ? token : getStoredToken();

  const requestHeaders = {
    Accept: 'application/json',
    ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    ...headers,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers: requestHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const message =
      data?.error || data?.message || `Request failed with status ${response.status}`;
    throw new ApiClientError(message, response.status, data?.details || null, data);
  }

  return data;
}

export const healthApi = {
  check: () => apiRequest('/health'),
};

export const authApi = {
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  me: () => apiRequest('/auth/me'),
};

export const productsApi = {
  list: (params) => apiRequest(`/products${buildQueryString(params)}`),
  getBySlug: (slug) => apiRequest(`/products/${encodeURIComponent(slug)}`),
  addReview: (productId, payload) =>
    apiRequest(`/products/${encodeURIComponent(productId)}/reviews`, {
      method: 'POST',
      body: payload,
    }),
};

export const promoApi = {
  validate: (code, subtotalUSD, shippingUSD) =>
    apiRequest('/promo/validate', {
      method: 'POST',
      body: { code, subtotalUSD, shippingUSD },
    }),
};

export const ordersApi = {
  create: (payload) => apiRequest('/orders', { method: 'POST', body: payload }),
  myOrders: () => apiRequest('/orders/my'),
  getById: (id) => apiRequest(`/orders/${encodeURIComponent(id)}`),
};

export const wishlistApi = {
  get: () => apiRequest('/wishlist'),
  toggle: (productId) =>
    apiRequest('/wishlist/toggle', { method: 'POST', body: { productId } }),
};

export const adminApi = {
  analytics: () => apiRequest('/admin/analytics'),
  listOrders: (params) => apiRequest(`/admin/orders${buildQueryString(params)}`),
  updateOrderStatus: (id, payload = {}) =>
    apiRequest(`/admin/orders/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: payload,
    }),
  createProduct: (payload) =>
    apiRequest('/admin/products', { method: 'POST', body: payload }),
  updateProduct: (id, payload) =>
    apiRequest(`/admin/products/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: payload,
    }),
  deleteProduct: (id) =>
    apiRequest(`/admin/products/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};

export default apiRequest;
