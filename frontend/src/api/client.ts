import { clearToken, getToken } from './token'

// Empty by default, so URLs stay relative and go through the Vite proxy (dev) or nginx (prod).
// Set VITE_API_BASE_URL in a .env file only if the backend lives somewhere else.
const API_BASE: string = import.meta.env.VITE_API_BASE_URL ?? ''

// Every backend endpoint lives under this prefix (see @RequestMapping in the controllers).
const API_PREFIX = '/api/v1'


// ---------- Types used by this file ----------

// The only HTTP methods our backend uses.
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

// Query parameters: ?page=0&size=10&name=ali  (empty values are skipped)
type QueryParams = Record<string, string | number | boolean | undefined | null>

// The second argument of request(). Every field is optional.
interface RequestOptions {
  method?: HttpMethod
  body?: unknown
  params?: QueryParams
}


// ---------- Errors ----------

// Finds a readable message in an error body we know nothing about.
function getErrorMessage(status: number, body: unknown): string {
  if (typeof body === 'object' && body !== null) {
    // GlobalExceptionHandler sends { status, message }
    if ('message' in body && typeof body.message === 'string') {
      return body.message
    }
    // Spring's own errors (e.g. a missing query param) send { status, error, path }
    if ('error' in body && typeof body.error === 'string') {
      return body.error
    }
  }
  return `Request failed with status ${status}`
}

// The backend answered, but with an error status (400, 401, 404, 409, 500...).
export class ApiError extends Error {
  status: number
  body: unknown

  constructor(status: number, body: unknown) {
    super(getErrorMessage(status, body))
    this.name = 'ApiError'
    this.status = status
    this.body = body
  }
}

// The request never reached any server (dev server stopped, no network).
export class NetworkError extends Error {
  constructor(cause: unknown) {
    super('Could not reach the server. Is the backend running?')
    this.name = 'NetworkError'
    this.cause = cause
  }
}


// ---------- URL ----------

// Builds "/api/v1/tasks/search?title=spring&page=0&size=10", skipping empty values.
function buildUrl(path: string, params?: QueryParams): string {
  const url = API_BASE + API_PREFIX + path
  if (!params) {
    return url
  }

  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, String(value))
    }
  }

  const queryString = query.toString()
  return queryString ? `${url}?${queryString}` : url
}


// ---------- The one function that talks to the backend ----------

// Sends one request and returns the parsed JSON body as type T (or null for 204 No Content).
export async function request<T>(
  path: string,
  { method = 'GET', body, params }: RequestOptions = {},
): Promise<T> {
  // Build the headers for this request.
  const headers: Record<string, string> = {}
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  // Logged in? Send the token, so the backend's JWT filter lets us in.
  const token = getToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  let response: Response
  try {
    response = await fetch(buildUrl(path, params), {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch (err) {
    // fetch only throws when there was no response at all.
    throw new NetworkError(err)
  }

  // DELETE returns 204 with an empty body; reading JSON from it would crash.
  if (response.status === 204) {
    return null as T
  }

  // Read as text first, so an empty or non-JSON body doesn't crash JSON parsing.
  const text = await response.text()
  let data: unknown = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = text
    }
  }

  // We sent a token but the backend said 401 → token expired or invalid.
  // Log out and go to the login page.
  if (response.status === 401 && token) {
    clearToken()
    window.location.assign('/login')
  }

  // fetch does NOT throw on 400/404/500, so check ourselves.
  if (!response.ok) {
    throw new ApiError(response.status, data)
  }

  return data as T
}


// Turns anything caught in a catch block into text we can show on screen.
export function toErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Something went wrong'
}
