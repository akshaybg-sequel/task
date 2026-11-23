import { request } from './client'
import type { Page, PageOptions } from '../types/api'
import type { User } from '../types/user'

// GET /api/v1/users  →  UserResponse[]
export function getUsers(): Promise<User[]> {
  return request<User[]>('/users')
}

// GET /api/v1/users/{id}  →  UserResponse
export function getUser(id: number): Promise<User> {
  return request<User>(`/users/${id}`)
}

// GET /api/v1/users/search?name=..&page=..&size=..&sort=..  →  Page<UserResponse>
export function searchUsers(
  name: string,
  { page = 0, size = 10, sort }: PageOptions = {},
): Promise<Page<User>> {
  return request<Page<User>>('/users/search', { params: { name, page, size, sort } })
}

// DELETE /api/v1/users/{id}  →  204, returns null
export function deleteUser(id: number): Promise<null> {
  return request<null>(`/users/${id}`, { method: 'DELETE' })
}
