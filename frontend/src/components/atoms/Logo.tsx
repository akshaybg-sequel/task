// Orange wave mark + app name (sidebar).
function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-[#FF9A5C] to-brand text-white">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 9c2.5-2 5.5-2 8 0s5.5 2 8 0" />
          <path d="M4 14c2.5-2 5.5-2 8 0s5.5 2 8 0" />
        </svg>
      </span>
      <span className="text-xl font-bold tracking-tight text-ink">Team Task</span>
    </div>
  )
}

export default Logo
