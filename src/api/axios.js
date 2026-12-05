
import axios from 'axios';

// Electron file:// uses Django directly.
// HTTPS browser access uses Caddy.
// Vite development uses Django directly.
export const API_ORIGIN =
  window.location.protocol === 'file:' || !window.location.hostname
    ? 'http://127.0.0.1:8000'
    : window.location.port === '5173'
      ? 'http://127.0.0.1:8000'
      : window.location.origin;

const api = axios.create({
  baseURL: `${API_ORIGIN}/api/`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
