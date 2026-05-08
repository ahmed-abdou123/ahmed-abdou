const API_URL = '/api';

const apiRequest = async (path, options = {}) => {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Server error');
  }
  return data;
};

const authHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export async function fetchProducts(search = '') {
  const query = search ? `?search=${encodeURIComponent(search)}` : '';
  return apiRequest(`/products${query}`);
}

export async function login(email, password) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export async function register(name, email, password) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password })
  });
}

export async function fetchCart() {
  return apiRequest('/cart', {
    headers: authHeaders()
  });
}

export async function addToCart(productId, quantity = 1) {
  return apiRequest('/cart', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ productId, quantity })
  });
}

export async function updateCartItem(productId, quantity) {
  return apiRequest(`/cart/${productId}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({ quantity })
  });
}

export async function removeCartItem(productId) {
  return apiRequest(`/cart/${productId}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
}
