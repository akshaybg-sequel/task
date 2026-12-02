import type { ReactNode } from 'react'

const tones = {
  brand: 'bg-brand/10 text-brand',
  neutral: 'bg-ink/5 text-ink-soft',
}

interface BadgeProps {
  tone?: keyof typeof tones
  children: ReactNode
}

function Badge({ tone = 'brand', children }: BadgeProps) {
  return (
    <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  )
}

export default Badge
