import { Navigate, Outlet } from 'react-router'
import { getToken } from '../api/token'

// Wraps pages only for logged-out users (login, register).
// Already logged in → go to /users.  No token → show the child route.
function GuestRoute() {
  if (getToken()) {
    return <Navigate to="/users" replace />
  }
  return <Outlet />
}

export default GuestRoute
