import AppIcon from '../atoms/AppIcon'
import type { AppIconName } from '../atoms/AppIcon'

export interface TabItem<T extends string> {
  id: T
  label: string
  icon: AppIconName
}

interface TabBarProps<T extends string> {
  tabs: TabItem<T>[]
  active: T
  onChange: (id: T) => void
}

function TabBar<T extends string>({ tabs, active, onChange }: TabBarProps<T>) {
  return (
    <div role="tablist" className="flex gap-2 overflow-x-auto border-b border-line">
      {tabs.map((tab) => {
        const selected = tab.id === active
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={`-mb-px flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand ${
              selected ? 'border-brand text-brand' : 'border-transparent text-ink-soft hover:text-ink'
            }`}
          >
            <AppIcon name={tab.icon} size={18} />
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}

export default TabBar
