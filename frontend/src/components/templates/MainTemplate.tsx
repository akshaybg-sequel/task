import { useState } from 'react'
import type { ReactNode } from 'react'
import AppSidebar from '../organisms/AppSidebar'
import AppTopbar from '../organisms/AppTopbar'

interface MainTemplateProps {
  username: string
  onLogout: () => void
  children: ReactNode
}

// Every logged-in page: grey canvas, sidebar on the left, top bar, white rounded content panel.
function MainTemplate({ username, onLogout, children }: MainTemplateProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-canvas font-app text-ink">
      <AppSidebar open={menuOpen} onClose={() => setMenuOpen(false)} onLogout={onLogout} />

      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopbar username={username} onMenu={() => setMenuOpen(true)} />
        <main className="flex-1 bg-white p-4 sm:p-6 lg:rounded-tl-[28px] lg:p-8">{children}</main>
      </div>
    </div>
  )
}

export default MainTemplate
