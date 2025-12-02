// User Types
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role?: UserRole
  emailVerified?: boolean
  phone?: string
  bio?: string
  createdAt: string
  updatedAt: string
}

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MODERATOR = 'moderator',
  GUEST = 'guest',
}

// Authentication Request Types
export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterData {
  name: string
  email: string
  password: string
  confirmPassword?: string
  phone?: string
  acceptTerms?: boolean
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  token: string
  password: string
  confirmPassword: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export interface UpdateProfileRequest {
  name?: string
  email?: string
  phone?: string
  bio?: string
  avatar?: string
}

export interface VerifyEmailRequest {
  token: string
}

// Authentication Response Types
export interface AuthResponse {
  user: User
  token: string
  refreshToken?: string
  expiresIn?: number
}

export interface RefreshTokenResponse {
  token: string
  refreshToken?: string
  expiresIn?: number
}

export interface AuthError {
  message: string
  code?: string
  field?: string
}

// Authentication State Types
export interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: UpdateProfileRequest) => Promise<void>
  changePassword: (data: ChangePasswordRequest) => Promise<void>
  refreshAuthToken: () => Promise<void>
  clearError: () => void
}

// Token Types
export interface DecodedToken {
  userId: string
  email: string
  role: UserRole
  iat: number
  exp: number
}

export interface TokenPair {
  accessToken: string
  refreshToken: string
}

// Session Types
export interface Session {
  id: string
  userId: string
  token: string
  userAgent?: string
  ipAddress?: string
  expiresAt: string
  createdAt: string
}

// OAuth Types
export interface OAuthProvider {
  google?: boolean
  facebook?: boolean
  github?: boolean
  twitter?: boolean
}

export interface OAuthCredentials {
  provider: keyof OAuthProvider
  token: string
  profile?: OAuthProfile
}

export interface OAuthProfile {
  id: string
  email: string
  name: string
  avatar?: string
  verified?: boolean
}

// Validation Types
export interface ValidationError {
  field: string
  message: string
}

export interface ValidationErrors {
  [key: string]: string
}

// Permission Types
export interface Permission {
  id: string
  name: string
  description?: string
}

export interface UserPermissions {
  userId: string
  permissions: Permission[]
  roles: UserRole[]
}