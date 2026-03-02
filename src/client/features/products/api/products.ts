import { api } from '@/services/api/axios';

export const getProducts = async (params: { page: number; limit: number; search?: string }) => {
  const response = await api.get('/products', { params });
  return response.data;
};

export const createProduct = async (data: any) => {
  const response = await api.post('/products', data);
  return response.data;
};

export const updateProduct = async ({ id, data }: { id: string; data: any }) => {
  const response = await api.put(`/products/${id}`, data);
  return response.data;
};

export const deleteProduct = async (id: string) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
