import type { ReactNode } from 'react'
import AuthNavbar from '../organisms/AuthNavbar'

interface AuthTemplateProps {
  children: ReactNode
}

// Full-screen background image + navbar + one frosted-glass card (login, register).
function AuthTemplate({ children }: AuthTemplateProps) {
  return (
    <div className="flex min-h-screen items-center justify-center auth-bg px-4 pt-24 pb-8">
      <AuthNavbar />
      <div className="relative w-full max-w-[400px] overflow-hidden rounded-[20px] border-2 border-white/50 bg-white/10 px-6 py-10 shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-[20px] sm:px-10">
        {children}
      </div>
    </div>
  )
}

export default AuthTemplate
