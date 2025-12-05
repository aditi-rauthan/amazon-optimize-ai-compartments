import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:4000/api'
});

export const optimizeASIN = (asin) => api.post('/optimize', { asin }).then(r => r.data);
export const getHistory = (asin) => api.get(`/history/${asin}`).then(r => r.data);
export const getRecent = () => api.get('/history').then(r => r.data);
