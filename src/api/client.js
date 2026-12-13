import axios from 'axios'

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const TOKEN_KEY = 'telused_token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

const api = axios.create({ baseURL: API_URL })

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(undefined, (error) => {
  // The token expired or is invalid: ask the user to log in again
  if (error.response?.status === 401 && getToken()) {
    clearToken()
    window.location.assign('/login')
  }
  return Promise.reject(error)
})

/** Images are stored as paths on the API server, such as /uploads/a.jpg */
export const fileUrl = (path) => (path ? `${API_URL}${path}` : undefined)

export function errorMessage(error) {
  const message = error.response?.data?.message
  if (Array.isArray(message)) return message.join(', ')
  return message || 'Tidak bisa terhubung ke server'
}

export default api
