// The token is stored in the browser under this name.
const TOKEN_KEY = 'token'

// Returns the saved token, or null if not logged in.
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

// Called after a successful login.
export function saveToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

// Called on logout.
export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}
