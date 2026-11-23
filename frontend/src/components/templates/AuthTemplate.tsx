import type { ReactNode } from 'react'
import { Card, CardContent } from '@mui/material'

interface AuthTemplateProps {
  children: ReactNode
}

// Grey full-screen background with one centered card (login, register).
function AuthTemplate({ children }: AuthTemplateProps) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  )
}

export default AuthTemplate
