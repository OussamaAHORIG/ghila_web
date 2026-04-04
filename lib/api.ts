const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
const ASSETS_URL = process.env.NEXT_PUBLIC_ASSETS_URL || 'http://localhost:5000/assets';

const apiCall = async (method: string, endpoint: string, body?: any) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const options: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };
  if (body) options.body = JSON.stringify(body);

  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  return response.json();
};

export const getAssetUrl = (filename: string) => `${ASSETS_URL}/${filename}`;

// Products API
export const getProducts = async (page: number = 1, limit: number = 20) => {
  return apiCall('GET', `/products?page=${page}&limit=${limit}`);
};

export const getProductById = async (id: string) => {
  return apiCall('GET', `/products/${id}`);
};

// Shops API
export const getShops = async () => {
  return apiCall('GET', '/shops');
};

// Orders API
export const getOrders = async () => {
  return apiCall('GET', '/orders');
};

// Cart API
export const getCart = async () => {
  return apiCall('GET', '/cart');
};

// Auth API
export const login = async (email: string, password: string) => {
  return apiCall('POST', '/auth/login', { email, password });
};

export const register = async (name: string, email: string, password: string) => {
  return apiCall('POST', '/auth/register', { name, email, password });
};
