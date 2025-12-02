import axios from 'axios'
import type { User, LoginCredentials, RegisterData } from '@/types/auth'

const API_URL =  'http://localhost:3000'

// Response Types
export interface AuthResponse {
  user: User
  token: string
  refreshToken?: string
}

// Axios instance with interceptors
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor for token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem('refreshToken')
        const { data } = await axios.post(`${API_URL}/auth/refresh`, {
          refreshToken,
        })

        localStorage.setItem('accessToken', data.token)
        apiClient.defaults.headers.Authorization = `Bearer ${data.token}`
        originalRequest.headers.Authorization = `Bearer ${data.token}`

        return apiClient(originalRequest)
      } catch (refreshError) {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

/**
 * Login user with email and password
 */
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials)

    // Store tokens
    if (data.token) {
      localStorage.setItem('accessToken', data.token)
    }
    if (data.refreshToken) {
      localStorage.setItem('refreshToken', data.refreshToken)
    }

    return data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Login failed')
    }
    throw error
  }
}

/**
 * Register a new user
 */
export const register = async (userData: RegisterData): Promise<AuthResponse> => {
  try {
    const { data } = await apiClient.post<AuthResponse>('/auth/register', userData)

    // Store tokens
    if (data.token) {
      localStorage.setItem('accessToken', data.token)
    }
    if (data.refreshToken) {
      localStorage.setItem('refreshToken', data.refreshToken)
    }

    return data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Registration failed')
    }
    throw error
  }
}

/**
 * Logout user and clear tokens
 */
export const logout = async (): Promise<void> => {
  try {
    await apiClient.post('/auth/logout')
  } catch (error) {
    console.error('Logout error:', error)
  } finally {
    // Always clear tokens even if API call fails
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }
}

/**
 * Get current user profile
 */
export const getProfile = async (): Promise<User> => {
  try {
    const { data } = await apiClient.get<User>('/auth/profile')
    return data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to fetch profile')
    }
    throw error
  }
}