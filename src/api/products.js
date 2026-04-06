import axios from 'axios';

const productApi = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
});

export const fetchProducts = async () => {
  const { data } = await productApi.get('/products');
  return data;
};

export const fetchProductById = async (id) => {
  const { data } = await productApi.get(`/products/${id}`);
  return data;
};
