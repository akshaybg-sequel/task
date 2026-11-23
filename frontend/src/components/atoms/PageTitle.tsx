import type { ReactNode } from 'react'
import { Typography } from '@mui/material'

interface PageTitleProps {
  children: ReactNode
  center?: boolean
}

function PageTitle({ children, center = false }: PageTitleProps) {
  return (
    <Typography variant="h5" className={center ? 'text-center' : ''}>
      {children}
    </Typography>
  )
}

export default PageTitle
