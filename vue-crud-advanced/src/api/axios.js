// src/api/axios.js
import axios from 'axios'
import { toast } from 'vue3-toastify'

const instance = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
})

// === REQUEST INTERCEPTOR ===
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// === RESPONSE INTERCEPTOR ===
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = '❌ Error.'

    if (error.response) {
      message = error.response.data?.message || `Greška ${error.response.status}: ${error.response.statusText}`
    } else if (error.request) {
      message = '⚠️ Server is not responding. Please check internet connection.'
    } else {
      message = error.message
    }

    // Automatski toast error
    toast.error(message, { autoClose: 3000 })

    return Promise.resolve({ error: true, message })
  }
)

export default {
  async get(url, config = {}) {
    const res = await instance.get(url, config)
    return res.data ?? res
  },
  async post(url, data = {}, config = {}) {
    const res = await instance.post(url, data, config)
    return res.data ?? res
  },
  async put(url, data = {}, config = {}) {
    const res = await instance.put(url, data, config)
    return res.data ?? res
  },
  async delete(url, config = {}) {
    const res = await instance.delete(url, config)
    return res.data ?? res
  },
}
