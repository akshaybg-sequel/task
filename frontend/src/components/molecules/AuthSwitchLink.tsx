import { Link, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'

interface AuthSwitchLinkProps {
  text: string
  linkText: string
  to: string
}

function AuthSwitchLink({ text, linkText, to }: AuthSwitchLinkProps) {
  return (
    <Typography variant="body2" className="text-center">
      {text}{' '}
      <Link component={RouterLink} to={to}>
        {linkText}
      </Link>
    </Typography>
  )
}

export default AuthSwitchLink
