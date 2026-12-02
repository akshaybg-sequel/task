import { useEffect, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'
import AppIcon from '../atoms/AppIcon'

interface AddTaskFormProps {
  onAdd: (title: string) => Promise<string>   // '' = saved, otherwise the error text
}

// Orange "+ Add task" button; the form opens in a small panel below it.
// The task is always yours (the backend uses the JWT).
function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  function close() {
    setOpen(false)
    setTitle('')
    setError('')
  }

  // Click outside the panel → close it
  useEffect(() => {
    if (!open) {
      return
    }
    function handleClick(event: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) {
        close()
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    const message = await onAdd(title.trim())
    setSaving(false)
    if (message) {
      setError(message)
    } else {
      close()
    }
  }

  return (
    <div ref={boxRef} className="relative">
      <button
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-2 rounded-full bg-brand px-4 py-2 text-[15px] font-semibold text-white shadow-[0_4px_14px_rgba(244,98,48,0.3)] transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <AppIcon name="plusCircle" size={18} />
        Add task
      </button>

      {open && (
        <form
          onSubmit={handleSubmit}
          onKeyDown={(e) => e.key === 'Escape' && close()}
          className="absolute top-full left-0 z-20 sm:right-0 sm:left-auto mt-2 flex w-[min(20rem,calc(100vw-2rem))] flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-[0_12px_32px_rgba(13,12,34,0.12)]"
        >
          <p className="text-[15px] font-semibold text-ink">New task</p>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            aria-label="Task title"
            required
            minLength={3}
            maxLength={100}
            autoFocus
            className="h-10 rounded-lg border border-line px-3 text-[15px] text-ink outline-none focus:border-ink/30"
          />

          {error && <p className="text-[13px] text-red-600">{error}</p>}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="h-9 flex-1 cursor-pointer rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? 'Adding...' : 'Add'}
            </button>
            <button
              type="button"
              onClick={close}
              className="h-9 cursor-pointer rounded-lg border border-line px-4 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default AddTaskForm
