import { useEffect, useRef, useState } from 'react'
import { toErrorMessage } from '../../api/client'
import { getMe } from '../../api/users'
import type { Profile } from '../../types/user'
import Avatar from '../atoms/Avatar'

interface ProfileMenuProps {
  fallbackName: string   // shown until /users/me answers
}

// Click → a small card drops down below with my details (GET /users/me). Nothing else.
function ProfileMenu({ fallbackName }: ProfileMenuProps) {
  const [open, setOpen] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [error, setError] = useState('')
  const boxRef = useRef<HTMLDivElement>(null)

  // Load once, so the initials are right straight away
  useEffect(() => {
    getMe()
      .then(setProfile)
      .catch((err: unknown) => setError(toErrorMessage(err)))
  }, [])

  function toggle() {
    const next = !open
    setOpen(next)
    if (next) {
      // Fresh task counts every time it opens
      getMe()
        .then((me) => {
          setProfile(me)
          setError('')
        })
        .catch((err: unknown) => setError(toErrorMessage(err)))
    }
  }

  // Click outside or Escape → close
  useEffect(() => {
    if (!open) {
      return
    }
    function handleClick(event: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const name = profile?.name || fallbackName || 'You'
  const stats = [
    { label: 'Total', value: profile?.totalTasks },
    { label: 'Open', value: profile ? profile.totalTasks - profile.completedTasks : undefined },
    { label: 'Done', value: profile?.completedTasks },
  ]

  return (
    <div ref={boxRef} className="relative shrink-0">
      <button
        type="button"
        onClick={toggle}
        aria-label="My profile"
        aria-expanded={open}
        className="flex cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <Avatar name={name} size="lg" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Profile details"
          className="absolute top-full right-0 z-30 mt-2 w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_32px_rgba(13,12,34,0.12)]"
        >
          <div className="relative p-4">
            <div aria-hidden="true" className="pointer-events-none absolute -top-12 -right-10 h-32 w-32 rounded-full bg-[#FFC9A8] opacity-50 blur-2xl" />
            <div className="relative flex items-center gap-3">
              <Avatar name={name} size="lg" />
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold text-ink">{name}</p>
                {profile && <p className="truncate text-[13px] text-ink-soft">@{profile.username} · ID #{profile.id}</p>}
              </div>
            </div>
          </div>

          {error ? (
            <p className="px-4 pb-4 text-[13px] text-red-600">{error}</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 px-4 pb-4 text-center">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-canvas/70 py-2">
                  <p className="text-lg font-semibold text-ink">
                    {stat.value ?? <span className="inline-block h-4 w-5 animate-pulse rounded bg-line align-middle" />}
                  </p>
                  <p className="text-[11px] font-medium text-ink-soft">{stat.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ProfileMenu
