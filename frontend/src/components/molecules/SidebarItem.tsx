import { NavLink } from 'react-router'
import AppIcon from '../atoms/AppIcon'
import type { AppIconName } from '../atoms/AppIcon'

interface SidebarItemProps {
  icon: AppIconName
  label: string
  to?: string            // a page → link
  onClick?: () => void   // no page → button (e.g. Logout). Neither → "coming soon" item.
}

const base =
  'flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand'

function SidebarItem({ icon, label, to, onClick }: SidebarItemProps) {
  if (to) {
    return (
      <NavLink
        to={to}
        end
        onClick={onClick}
        className={({ isActive }) =>
          `${base} ${isActive ? 'bg-white text-ink shadow-[0_1px_3px_rgba(13,12,34,0.06)]' : 'text-ink-soft hover:bg-white/60 hover:text-ink'}`
        }
      >
        <AppIcon name={icon} />
        {label}
      </NavLink>
    )
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${base} cursor-pointer text-ink-soft hover:bg-white/60 hover:text-ink`}>
        <AppIcon name={icon} />
        {label}
      </button>
    )
  }

  return (
    <span aria-disabled="true" title="Coming soon" className={`${base} cursor-default text-ink-soft/55`}>
      <AppIcon name={icon} />
      {label}
    </span>
  )
}

export default SidebarItem
