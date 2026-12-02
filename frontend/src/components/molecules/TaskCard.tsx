import type { Task } from '../../types/task'
import AppIcon from '../atoms/AppIcon'
import Avatar from '../atoms/Avatar'
import Badge from '../atoms/Badge'

// Soft colour glow in the corner, picked by task id (like the reference design).
const glows = ['bg-[#C9B8FF]', 'bg-[#A9CCFF]', 'bg-[#FFC9A8]']

interface TaskCardProps {
  task: Task
  assignee: string
  busy: boolean
  onToggle: () => void
}

function TaskCard({ task, assignee, busy, onToggle }: TaskCardProps) {
  return (
    <article className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-[0_1px_3px_rgba(13,12,34,0.05)] transition-shadow hover:shadow-[0_8px_24px_rgba(13,12,34,0.08)]">
      <div aria-hidden="true" className={`pointer-events-none absolute -right-14 -bottom-14 h-40 w-40 rounded-full opacity-45 blur-3xl ${glows[task.id % glows.length]}`} />

      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[13px] text-ink-soft">
            <AppIcon name="tasks" size={16} />
            Task #{task.id}
          </span>
          <Badge tone={task.completed ? 'neutral' : 'brand'}>{task.completed ? 'Done' : 'To do'}</Badge>
        </div>

        <h3 className={`mt-3 text-lg leading-snug font-semibold break-words ${task.completed ? 'text-ink-soft line-through decoration-ink-soft/40' : 'text-ink'}`}>
          {task.title}
        </h3>

        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Avatar name={assignee} size="sm" />
            <span className="truncate text-[13px] text-ink-soft">{assignee}</span>
          </div>
          <button
            type="button"
            onClick={onToggle}
            disabled={busy}
            className="flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink-soft transition-colors hover:border-ink/20 hover:text-ink focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50"
          >
            <AppIcon name={task.completed ? 'undo' : 'check'} size={14} />
            {task.completed ? 'Reopen' : 'Mark done'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default TaskCard
