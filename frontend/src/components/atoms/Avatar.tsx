// Soft colour pairs; the same name always gets the same colour.
const palette = [
  'bg-[#FFE1D2] text-[#C2410C]',
  'bg-[#E4DDFB] text-[#5B47B8]',
  'bg-[#D8E8FB] text-[#2563A8]',
  'bg-[#DDF3E4] text-[#24784A]',
]

const sizes = {
  sm: 'h-7 w-7 text-[11px]',
  md: 'h-9 w-9 text-xs',
  lg: 'h-10 w-10 text-sm',
}

interface AvatarProps {
  name: string
  size?: keyof typeof sizes
}

function Avatar({ name, size = 'md' }: AvatarProps) {
  const initials =
    name
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || '?'

  let hash = 0
  for (const char of name) {
    hash += char.charCodeAt(0)
  }

  return (
    <span
      title={name}
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ring-2 ring-white ${sizes[size]} ${palette[hash % palette.length]}`}
    >
      {initials}
    </span>
  )
}

export default Avatar
