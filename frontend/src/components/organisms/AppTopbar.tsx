import AppIcon from '../atoms/AppIcon'
import type { AppIconName } from '../atoms/AppIcon'
import ProfileMenu from '../molecules/ProfileMenu'
import SearchBox from '../molecules/SearchBox'

interface AppTopbarProps {
  username: string
  onMenu: () => void
}

function RoundIcon({ icon, label }: { icon: AppIconName; label: string }) {
  return (
    <span
      title={`${label} (coming soon)`}
      className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink-soft sm:flex"
    >
      <AppIcon name={icon} />
    </span>
  )
}

function AppTopbar({ username, onMenu }: AppTopbarProps) {
  return (
    <header className="flex items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onMenu}
        aria-label="Open menu"
        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-ink lg:hidden"
      >
        <AppIcon name="menu" />
      </button>

      <div className="flex flex-1 justify-end">
        <SearchBox />
      </div>
      <RoundIcon icon="bell" label="Notifications" />
      <RoundIcon icon="chat" label="Messages" />
      <ProfileMenu fallbackName={username} />
    </header>
  )
}

export default AppTopbar
