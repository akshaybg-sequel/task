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

// Reads the username from the token (the backend puts it in the "sub" claim).
// Display only: the signature is checked by the backend, not here.
export function getUsername(): string {
  const token = getToken()
  if (!token) {
    return ''
  }
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const claims = JSON.parse(atob(payload)) as { sub?: string }
    return claims.sub ?? ''
  } catch {
    return ''
  }
}
