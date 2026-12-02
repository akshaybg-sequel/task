import { request } from './client'
import type { Profile, User } from '../types/user'

// Only the logged-in user's own data is reachable; other ids return 404.

// GET /api/v1/users/me  →  ProfileResponse
export function getMe(): Promise<Profile> {
  return request<Profile>('/users/me')
}

// GET /api/v1/users/{id}  →  UserResponse (only your own id)
export function getUser(id: number): Promise<User> {
  return request<User>(`/users/${id}`)
}

// DELETE /api/v1/users/{id}  →  204, returns null (only your own id)
export function deleteUser(id: number): Promise<null> {
  return request<null>(`/users/${id}`, { method: 'DELETE' })
}
