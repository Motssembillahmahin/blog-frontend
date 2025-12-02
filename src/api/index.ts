import axios from 'axios'

// Create axios instance with base URL
const apiClient = axios.create({
  baseURL:
    ((typeof process !== 'undefined' && (process as any).env?.VITE_API_URL) as string) ||
    ((window as any).__VITE_API_URL__ as string) ||
    'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for adding auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for handling token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem('refresh_token')
        // Determine API URL as in apiClient
        const apiUrl =
          ((typeof process !== 'undefined' && (process as any).env?.VITE_API_URL) as string) ||
          ((window as any).__VITE_API_URL__ as string) ||
          'http://localhost:8000';
        const response = await axios.post(
          `${apiUrl.replace(/\/$/, '')}/auth/refresh`,
          { refresh_token: refreshToken }
        )

        const { access_token } = response.data
        localStorage.setItem('access_token', access_token)

        originalRequest.headers.Authorization = `Bearer ${access_token}`
        return apiClient(originalRequest)
      } catch (refreshError) {
        // Refresh token failed, redirect to login
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default apiClient