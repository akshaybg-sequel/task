import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { toErrorMessage } from '../api/client'
import { getMe } from '../api/users'
import AppIcon from '../components/atoms/AppIcon'
import Avatar from '../components/atoms/Avatar'
import MessageAlert from '../components/atoms/MessageAlert'
import type { Profile } from '../types/user'

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-canvas/70 p-5">
      <p className="text-[13px] font-medium text-ink-soft">{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">{value}</p>
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
      <dt className="text-[13px] font-medium text-ink-soft">{label}</dt>
      <dd className="text-[15px] font-semibold break-all text-ink">{value}</dd>
    </div>
  )
}

// The logged-in user's own details (GET /users/me). Nobody else's profile is reachable.
function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getMe()
      .then(setProfile)
      .catch((err: unknown) => setError(toErrorMessage(err)))
  }, [])

  if (error) {
    return <MessageAlert message={error} />
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-3xl animate-pulse" aria-label="Loading profile">
        <div className="h-36 rounded-3xl bg-canvas" />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="h-24 rounded-2xl bg-canvas" />
          <div className="h-24 rounded-2xl bg-canvas" />
          <div className="h-24 rounded-2xl bg-canvas" />
        </div>
      </div>
    )
  }

  const open = profile.totalTasks - profile.completedTasks
  const percent = profile.totalTasks === 0 ? 0 : Math.round((profile.completedTasks / profile.totalTasks) * 100)

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      {/* Header card with a soft glow, like the task cards */}
      <section className="relative overflow-hidden rounded-3xl border border-line bg-white p-6 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-[#FFC9A8] opacity-50 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-[#C9B8FF] opacity-40 blur-3xl" />

        <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="scale-150 origin-left sm:origin-center">
            <Avatar name={profile.name} size="lg" />
          </div>
          <div className="min-w-0 sm:ml-4">
            <h1 className="truncate text-2xl font-semibold tracking-tight text-ink">{profile.name}</h1>
            <p className="mt-0.5 truncate text-[15px] text-ink-soft">@{profile.username}</p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:ml-auto"
          >
            <AppIcon name="board" size={18} />
            My board
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total tasks" value={profile.totalTasks} />
        <StatCard label="Open" value={open} />
        <StatCard label="Completed" value={profile.completedTasks} />
      </section>

      <section className="rounded-3xl border border-line bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Progress</h2>
          <span className="text-sm font-semibold text-brand">{percent}%</span>
        </div>
        <div
          className="mt-3 h-2.5 overflow-hidden rounded-full bg-canvas"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Tasks completed"
        >
          <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-2 text-[13px] text-ink-soft">
          {profile.completedTasks} of {profile.totalTasks} tasks done
        </p>
      </section>

      <section className="rounded-3xl border border-line bg-white px-6 py-3">
        <h2 className="pt-3 pb-1 text-lg font-semibold text-ink">Account details</h2>
        <dl className="divide-y divide-line">
          <DetailRow label="Full name" value={profile.name} />
          <DetailRow label="Username" value={profile.username} />
          <DetailRow label="User ID" value={`#${profile.id}`} />
        </dl>
      </section>
    </div>
  )
}

export default ProfilePage
