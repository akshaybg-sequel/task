import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'

interface AppHeaderProps {
  onLogout: () => void
}

function AppHeader({ onLogout }: AppHeaderProps) {
  return (
    <AppBar position="static">
      <Toolbar className="flex gap-2">
        <Typography variant="h6" className="flex-1">
          Team Task
        </Typography>
        <Button color="inherit" component={RouterLink} to="/users">
          Users
        </Button>
        <Button color="inherit" onClick={onLogout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  )
}

export default AppHeader
