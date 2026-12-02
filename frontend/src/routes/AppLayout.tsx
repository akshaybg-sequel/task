import { Outlet, useNavigate } from 'react-router'
import { clearToken, getUsername } from '../api/token'
import MainTemplate from '../components/templates/MainTemplate'

// Layout for every logged-in page: MainTemplate (sidebar + top bar) + the current page.
function AppLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    clearToken()
    navigate('/login', { replace: true })
  }

  return (
    <MainTemplate username={getUsername()} onLogout={handleLogout}>
      <Outlet />
    </MainTemplate>
  )
}

export default AppLayout
