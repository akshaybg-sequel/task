import { request } from './client'
import type { Page, PageOptions } from '../types/api'
import type { Task, TaskRequest } from '../types/task'

// GET /api/v1/tasks  →  TaskResponse[]
export function getTasks(): Promise<Task[]> {
  return request<Task[]>('/tasks')
}

// GET /api/v1/tasks/{id}  →  TaskResponse
export function getTask(id: number): Promise<Task> {
  return request<Task>(`/tasks/${id}`)
}

// POST /api/v1/tasks  →  TaskResponse
export function createTask(task: TaskRequest): Promise<Task> {
  return request<Task>('/tasks', { method: 'POST', body: task })
}

// PUT /api/v1/tasks/{id}  →  TaskResponse
export function updateTask(id: number, task: TaskRequest): Promise<Task> {
  return request<Task>(`/tasks/${id}`, { method: 'PUT', body: task })
}

// DELETE /api/v1/tasks/{id}  →  204, returns null
export function deleteTask(id: number): Promise<null> {
  return request<null>(`/tasks/${id}`, { method: 'DELETE' })
}

// GET /api/v1/tasks/user/{userId}?page=..&size=..&sort=..  →  Page<TaskResponse>
export function getTasksByUser(
  userId: number,
  { page = 0, size = 10, sort }: PageOptions = {},
): Promise<Page<Task>> {
  return request<Page<Task>>(`/tasks/user/${userId}`, { params: { page, size, sort } })
}

// GET /api/v1/tasks/completed?completed=..&page=..&size=..&sort=..  →  Page<TaskResponse>
export function getTasksByCompleted(
  completed: boolean,
  { page = 0, size = 10, sort }: PageOptions = {},
): Promise<Page<Task>> {
  return request<Page<Task>>('/tasks/completed', { params: { completed, page, size, sort } })
}

// GET /api/v1/tasks/search?title=..&page=..&size=..&sort=..  →  Page<TaskResponse>
export function searchTasks(
  title: string,
  { page = 0, size = 10, sort }: PageOptions = {},
): Promise<Page<Task>> {
  return request<Page<Task>>('/tasks/search', { params: { title, page, size, sort } })
}
