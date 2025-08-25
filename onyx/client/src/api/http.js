import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  withCredentials: false,
})

export function setAdminToken(token) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    localStorage.setItem('admin_token', token)
  } else {
    delete api.defaults.headers.common['Authorization']
    localStorage.removeItem('admin_token')
  }
}

// Initialize from storage
const saved = localStorage.getItem('admin_token')
if (saved) setAdminToken(saved)

