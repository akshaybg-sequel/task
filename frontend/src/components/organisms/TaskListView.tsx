import type { Task } from '../../types/task'
import AppIcon from '../atoms/AppIcon'
import Avatar from '../atoms/Avatar'
import Badge from '../atoms/Badge'

interface TaskListViewProps {
  tasks: Task[]
  ownerName: string
  busyId: number | null
  onToggle: (task: Task) => void
}

// Same tasks as the board, one row each.
function TaskListView({ tasks, ownerName, busyId, onToggle }: TaskListViewProps) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-line py-14 text-center text-sm text-ink-soft">
        No tasks found
      </div>
    )
  }

  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
      {tasks.map((task) => {
        return (
          <li key={task.id} className="flex items-center gap-3 bg-white px-4 py-3 transition-colors hover:bg-canvas/50">
            <button
              type="button"
              onClick={() => onToggle(task)}
              disabled={busyId === task.id}
              aria-label={task.completed ? `Reopen ${task.title}` : `Mark ${task.title} done`}
              className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50 ${
                task.completed ? 'border-brand bg-brand text-white' : 'border-line text-transparent hover:border-brand'
              }`}
            >
              <AppIcon name="check" size={14} />
            </button>
            <span className={`min-w-0 flex-1 truncate text-[15px] font-medium ${task.completed ? 'text-ink-soft line-through' : 'text-ink'}`}>
              {task.title}
            </span>
            <span className="hidden items-center gap-2 sm:flex">
              <Avatar name={ownerName} size="sm" />
              <span className="max-w-32 truncate text-[13px] text-ink-soft">{ownerName}</span>
            </span>
            <Badge tone={task.completed ? 'neutral' : 'brand'}>{task.completed ? 'Done' : 'To do'}</Badge>
          </li>
        )
      })}
    </ul>
  )
}

export default TaskListView
