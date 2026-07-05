import client from './client.js';

export const getProducts = ({ page = 1, limit = 50, categoria, branchId } = {}) => {
  const params = new URLSearchParams({ page, limit });
  if (categoria && categoria !== 'TODAS') params.append('categoria', categoria);
  if (branchId) params.append('branchId', branchId);
  return client.get(`/products?${params.toString()}`);
};

export const getCombos = ({ page = 1, limit = 50, branchId } = {}) => {
  const params = new URLSearchParams({ page, limit });
  if (branchId) params.append('branchId', branchId);
  return client.get(`/combos?${params.toString()}`);
};

export const getComboById = (id) => client.get(`/combos/${id}`);
