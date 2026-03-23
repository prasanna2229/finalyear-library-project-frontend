import axios from 'axios'
import { getToken } from './storage'

const api = axios.create({
  baseURL: 'https://finalyear-library-project-backend.onrender.com',
})

api.interceptors.request.use((config) => {
  const token = getToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export default api
