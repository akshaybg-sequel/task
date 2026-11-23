import type { ReactNode } from 'react'
import AppHeader from '../organisms/AppHeader'

interface MainTemplateProps {
  onLogout: () => void
  children: ReactNode
}

// Top bar + centered content area (every logged-in page).
function MainTemplate({ onLogout, children }: MainTemplateProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <AppHeader onLogout={onLogout} />
      <main className="max-w-2xl mx-auto p-6">{children}</main>
    </div>
  )
}

export default MainTemplate
