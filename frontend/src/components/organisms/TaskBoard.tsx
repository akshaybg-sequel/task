import type { Task } from '../../types/task'
import SkeletonCard from '../atoms/SkeletonCard'
import TaskCard from '../molecules/TaskCard'
import BoardColumn from './BoardColumn'

interface TaskBoardProps {
  tasks: Task[]
  ownerName: string   // every task belongs to the logged-in user
  loading: boolean
  busyId: number | null
  onToggle: (task: Task) => void
}

// Three columns. The backend only knows open / done, so "In Progress" stays empty for now.
function TaskBoard({ tasks, ownerName, loading, busyId, onToggle }: TaskBoardProps) {
  const todo = tasks.filter((task) => !task.completed)
  const done = tasks.filter((task) => task.completed)

  function renderCards(list: Task[]) {
    if (loading) {
      return [<SkeletonCard key="a" />, <SkeletonCard key="b" />]
    }
    return list.map((task) => (
      <TaskCard
        key={task.id}
        task={task}
        assignee={ownerName}
        busy={busyId === task.id}
        onToggle={() => onToggle(task)}
      />
    ))
  }

  return (
    <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
      <BoardColumn title="To Do" count={todo.length} emptyText="No open tasks" loading={loading}>
        {renderCards(todo)}
      </BoardColumn>

      <BoardColumn title="In Progress" count={0} emptyText="Nothing in progress" loading={loading}>
        {loading && <SkeletonCard />}
      </BoardColumn>

      <BoardColumn title="Done" count={done.length} emptyText="No finished tasks yet" loading={loading}>
        {renderCards(done)}
      </BoardColumn>
    </div>
  )
}

export default TaskBoard
