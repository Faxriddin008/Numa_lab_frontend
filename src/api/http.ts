import axios from 'axios';

export const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:8000';

export const http = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false,
});

// Build absolute URL for media fields returned by Django (usually "/media/..." )
export function mediaUrl(path?: string | null) {
  if (!path) return '';
  if (typeof path !== 'string') return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  // Ensure exactly one slash between base and path
  if (path.startsWith('/')) return `${API_BASE_URL}${path}`;
  return `${API_BASE_URL}/${path}`;
}
