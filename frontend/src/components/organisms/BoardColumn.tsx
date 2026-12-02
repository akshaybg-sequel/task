import type { ReactNode } from 'react'

interface BoardColumnProps {
  title: string
  count: number
  emptyText: string
  loading?: boolean
  children?: ReactNode
  footer?: ReactNode
}

function BoardColumn({ title, count, emptyText, loading = false, children, footer }: BoardColumnProps) {
  return (
    <section className="flex flex-col rounded-3xl bg-canvas/70 p-4 sm:p-5">
      <header className="mb-4 flex items-center justify-between px-1">
        <h2 className="text-lg font-semibold text-ink">{title}</h2>
        {!loading && (
          <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-ink-soft">{count}</span>
        )}
      </header>

      <div className="flex flex-col gap-4">
        {!loading && count === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-line px-4 py-8 text-center text-sm text-ink-soft">
            {emptyText}
          </div>
        ) : (
          children
        )}
      </div>

      {footer && <div className="mt-4">{footer}</div>}
    </section>
  )
}

export default BoardColumn
