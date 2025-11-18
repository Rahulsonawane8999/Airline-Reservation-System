import axios from 'axios'

//const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
const BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api'

const instance = axios.create({
  baseURL: BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000
})

let authToken = null

const setAuthToken = (token) => {
  authToken = token
  if (token) instance.defaults.headers.common['Authorization'] = `Bearer ${token}`
  else delete instance.defaults.headers.common['Authorization']
}

// Response interceptor: on 401, just reject (backend has no refresh here)
instance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      // Optionally: emit event for logout
    }
    return Promise.reject(err)
  }
)

export default {
  ...instance,
  setAuthToken
}