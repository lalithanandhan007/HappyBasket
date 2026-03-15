import axios from 'axios';
import { User, Product, Order } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const user = localStorage.getItem('user');
  if (user) {
    const { token } = JSON.parse(user);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Auth API
export const authAPI = {
  register: async (name: string, email: string, password: string): Promise<User> => {
    const { data } = await api.post('/auth/register', { name, email, password });
    return data;
  },
  login: async (email: string, password: string): Promise<User> => {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
  },
  getProfile: async (): Promise<User> => {
    const { data } = await api.get('/auth/profile');
    return data;
  },
  updateProfile: async (profileData: Partial<User>): Promise<User> => {
    const { data } = await api.put('/auth/profile', profileData);
    return data;
  },
};

// Products API
export const productsAPI = {
  getProducts: async (params?: {
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
  }): Promise<Product[]> => {
    const { data } = await api.get('/products', { params });
    return data;
  },
  getProductById: async (id: string): Promise<Product> => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },
  createProduct: async (productData: Partial<Product>): Promise<Product> => {
    const { data } = await api.post('/products', productData);
    return data;
  },
  updateProduct: async (id: string, productData: Partial<Product>): Promise<Product> => {
    const { data } = await api.put(`/products/${id}`, productData);
    return data;
  },
  deleteProduct: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};

// Orders API
export const ordersAPI = {
  createOrder: async (orderData: {
    orderItems: Array<{
      product: string;
      name: string;
      quantity: number;
      image: string;
      price: number;
    }>;
    shippingAddress: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
    paymentMethod: string;
    itemsPrice: number;
    taxPrice: number;
    shippingPrice: number;
    totalPrice: number;
  }): Promise<Order> => {
    const { data } = await api.post('/orders', orderData);
    return data;
  },
  getOrderById: async (id: string): Promise<Order> => {
    const { data } = await api.get(`/orders/${id}`);
    return data;
  },
  getMyOrders: async (): Promise<Order[]> => {
    const { data } = await api.get('/orders/myorders');
    return data;
  },
  getAllOrders: async (): Promise<Order[]> => {
    const { data } = await api.get('/orders');
    return data;
  },
  payOrder: async (id: string, paymentResult: any): Promise<Order> => {
    const { data } = await api.put(`/orders/${id}/pay`, paymentResult);
    return data;
  },
  deliverOrder: async (id: string): Promise<Order> => {
    const { data } = await api.put(`/orders/${id}/deliver`);
    return data;
  },
};

export default api;
