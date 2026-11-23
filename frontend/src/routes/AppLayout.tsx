import { Outlet, useNavigate } from 'react-router'
import { clearToken } from '../api/token'
import MainTemplate from '../components/templates/MainTemplate'

// Layout for every logged-in page: MainTemplate (top bar) + the current page.
function AppLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    clearToken()
    navigate('/login', { replace: true })
  }

  return (
    <MainTemplate onLogout={handleLogout}>
      <Outlet />
    </MainTemplate>
  )
}

export default AppLayout
