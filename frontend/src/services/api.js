import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 5000
});

export async function fetchCategories() {
  const response = await apiClient.get('/categories');
  return response.data;
}

export async function fetchArtisans(params = {}) {
  const response = await apiClient.get('/artisans', { params });
  return response.data;
}

export async function fetchArtisan(id) {
  const response = await apiClient.get(`/artisans/${id}`);
  return response.data;
}

export default apiClient;
