import AppIcon from '../atoms/AppIcon'
import Logo from '../atoms/Logo'
import SidebarItem from '../molecules/SidebarItem'

interface AppSidebarProps {
  open: boolean          // only matters below lg (drawer)
  onClose: () => void
  onLogout: () => void
}

// Desktop (lg+): always visible on the left. Smaller: slide-in drawer with a dark backdrop.
function AppSidebar({ open, onClose, onLogout }: AppSidebarProps) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-ink/30 lg:hidden" onClick={onClose} aria-hidden="true" />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col overflow-y-auto bg-canvas px-4 py-6 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-2">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink-soft hover:bg-white lg:hidden"
          >
            <AppIcon name="close" />
          </button>
        </div>

        <p className="mt-8 mb-2 px-2 text-sm font-medium text-ink">General</p>
        <nav className="flex flex-col gap-1">
          <SidebarItem icon="dashboard" label="Dashboard" to="/" onClick={onClose} />
          <SidebarItem icon="folder" label="Projects" />
          <SidebarItem icon="tasks" label="My Tasks" />
          <SidebarItem icon="calendar" label="Calendar" />
        </nav>

        <hr className="my-5 border-line" />

        <p className="mb-2 px-2 text-sm font-medium text-ink">All Channels</p>
        <SidebarItem icon="hash" label="General" />

        <div className="mt-auto flex flex-col gap-1 pt-8">
          <SidebarItem icon="user" label="Profile" to="/profile" onClick={onClose} />
          <SidebarItem icon="settings" label="Setting" />
          <SidebarItem icon="logout" label="Logout" onClick={onLogout} />
        </div>
      </aside>
    </>
  )
}

export default AppSidebar
