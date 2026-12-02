import { useLocation, useNavigate, useSearchParams } from 'react-router'
import AppIcon from '../atoms/AppIcon'

// Search lives in the URL (?q=...), so the board on "/" can read it.
// Typing on another page jumps to the board.
function SearchBox() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const value = searchParams.get('q') ?? ''

  function handleChange(text: string) {
    navigate(
      { pathname: '/', search: text ? `?q=${encodeURIComponent(text)}` : '' },
      { replace: location.pathname === '/' },
    )
  }

  return (
    <label className="flex h-11 w-full max-w-sm items-center gap-2.5 rounded-full border border-line bg-white px-4 text-ink-soft transition-colors focus-within:border-ink/25">
      <AppIcon name="search" size={18} />
      <input
        type="search"
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Search tasks"
        aria-label="Search tasks"
        className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-soft/70"
      />
    </label>
  )
}

export default SearchBox
