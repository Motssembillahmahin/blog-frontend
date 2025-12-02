import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types/auth'
import { login, register, logout as apiLogout, getProfile } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const accessToken = ref<string | null>(localStorage.getItem('accessToken'))
  const refreshToken = ref<string | null>(localStorage.getItem('refreshToken'))
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!accessToken.value && !!user.value)

  const setTokens = (access: string, refresh?: string) => {
    accessToken.value = access
    refreshToken.value = refresh || null
    localStorage.setItem('accessToken', access)
    if (refresh) {
      localStorage.setItem('refreshToken', refresh)
    }
  }

  const clearTokens = () => {
    accessToken.value = null
    refreshToken.value = null
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }

  const setUser = (userData: User) => {
    user.value = userData
  }

  const loginUser = async (credentials: { email: string; password: string }) => {
    try {
      isLoading.value = true
      error.value = null
      const response = await login(credentials)
      setTokens(response.token, response.refreshToken)
      await fetchUserProfile()
      return response
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Login failed'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const registerUser = async (userData: {
    name: string
    email: string
    password: string
    confirmPassword?: string
  }) => {
    try {
      isLoading.value = true
      error.value = null
      const response = await register(userData)
      setTokens(response.token, response.refreshToken)
      await fetchUserProfile()
      return response
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Registration failed'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const fetchUserProfile = async () => {
    try {
      const userData = await getProfile()
      setUser(userData)
    } catch (error) {
      console.error('Failed to fetch user profile:', error)
      clearTokens()
      user.value = null
      throw error
    }
  }

  const logout = async () => {
    try {
      if (accessToken.value) {
        await apiLogout() // Fixed: no parameters
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      clearTokens()
      user.value = null
      error.value = null
    }
  }

  const initializeAuth = async () => {
    if (accessToken.value) {
      try {
        await fetchUserProfile()
      } catch (err) {
        // Token is invalid, clear it
        clearTokens()
      }
    }
  }

  // Initialize user if token exists
  initializeAuth()

  return {
    user,
    accessToken,
    refreshToken,
    isAuthenticated,
    isLoading,
    error,
    loginUser,
    registerUser,
    logout,
    fetchUserProfile,
    initializeAuth,
  }
})