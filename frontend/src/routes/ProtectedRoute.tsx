import { Navigate, Outlet } from 'react-router'
import { getToken } from '../api/token'

// Wraps pages that need login.
// No token → go to /login.  Token → show the child route.
function ProtectedRoute() {
  if (!getToken()) {
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}

export default ProtectedRoute
