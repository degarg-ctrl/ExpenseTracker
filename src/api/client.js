// src/api/client.js
import axios from 'axios';

// Replace with your machine's local IP when testing on a physical device.
// e.g. 'http://192.168.31.52:5000'  — NOT 'http://localhost:5000' on device.
const BASE_URL = 'http://192.168.31.52:5000';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

export const expensesAPI = {
  getAll: () => client.get('/api/expenses'),
  create: (payload) => client.post('/api/expenses', payload),
  remove: (id) => client.delete(`/api/expenses/${id}`),
};
