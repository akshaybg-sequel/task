import { request } from './client'
import type { LoginRequest, LoginResponse } from '../types/auth'
import type { RegisterRequest, User } from '../types/user'

// POST /api/v1/auth/login  →  { token }
export function login(username: string, password: string): Promise<LoginResponse> {
  const body: LoginRequest = { username, password }
  return request<LoginResponse>('/auth/login', { method: 'POST', body })
}

// POST /api/v1/auth/register  →  UserResponse { id, name }
export function register(name: string, username: string, password: string): Promise<User> {
  const body: RegisterRequest = { name, username, password }
  return request<User>('/auth/register', { method: 'POST', body })
}
