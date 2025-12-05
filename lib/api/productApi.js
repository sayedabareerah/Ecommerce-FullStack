import api from '../api';

// public
export const fetchProducts = async (store) => {
  const { data } = await api.get('/products', { params: { store } });
  return data.products;
};

export const fetchProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data.product;
};

// admin
export const createProduct = async (payload) => {
  const { data } = await api.post('/products', payload);
  return data.product;
};

export const updateProduct = async (id, payload) => {
  const { data } = await api.put(`/products/${id}`, payload);
  return data.product;
};

export const deleteProduct = async (id) => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};
