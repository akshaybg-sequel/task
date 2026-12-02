import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { toErrorMessage } from '../api/client'
import { createTask, getTasks, updateTask } from '../api/tasks'
import { getMe } from '../api/users'
import AppIcon from '../components/atoms/AppIcon'
import AddTaskForm from '../components/molecules/AddTaskForm'
import MessageAlert from '../components/atoms/MessageAlert'
import TabBar from '../components/molecules/TabBar'
import type { TabItem } from '../components/molecules/TabBar'
import TaskBoard from '../components/organisms/TaskBoard'
import TaskListView from '../components/organisms/TaskListView'
import type { Task } from '../types/task'
import type { Profile } from '../types/user'

type Tab = 'board' | 'list' | 'activity' | 'files'

const tabs: TabItem<Tab>[] = [
  { id: 'board', label: 'Board', icon: 'board' },
  { id: 'list', label: 'List', icon: 'list' },
  { id: 'activity', label: 'Activity', icon: 'clock' },
  { id: 'files', label: 'Files', icon: 'file' },
]

// The logged-in user's own board. The backend only returns their tasks.
function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<number | null>(null)
  const [tab, setTab] = useState<Tab>('board')

  // The top bar's search box writes ?q=... into the URL
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim().toLowerCase()

  // Load my tasks and my profile together, once.
  useEffect(() => {
    Promise.all([getTasks(), getMe()])
      .then(([taskData, me]) => {
        setTasks(taskData)
        setProfile(me)
      })
      .catch((err: unknown) => setError(toErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  const ownerName = profile?.name ?? ''
  const visibleTasks = query ? tasks.filter((task) => task.title.toLowerCase().includes(query)) : tasks

  async function handleToggle(task: Task) {
    setError('')
    setBusyId(task.id)
    try {
      const updated = await updateTask(task.id, { title: task.title, completed: !task.completed })
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
    } catch (err) {
      setError(toErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  // Returns '' when saved, otherwise the error text for the form to show.
  async function handleAdd(title: string): Promise<string> {
    try {
      const created = await createTask({ title, completed: false })
      setTasks((prev) => [...prev, created])
      return ''
    } catch (err) {
      return toErrorMessage(err)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">My Tasks</h1>
          <p className="mt-1 text-[15px] text-ink-soft">
            {profile ? `Welcome back, ${profile.name}.` : 'Everything you are working on.'}
          </p>
        </div>
        {/* Right side: Add task */}
        <div className="flex flex-row items-center gap-3 sm:flex-col sm:items-end">
          {!loading && <AddTaskForm onAdd={handleAdd} />}
        </div>
      </div>

      <TabBar tabs={tabs} active={tab} onChange={setTab} />

      <MessageAlert message={error} />

      {query && !loading && (
        <p className="-mt-2 text-sm text-ink-soft">
          {visibleTasks.length} result{visibleTasks.length === 1 ? '' : 's'} for “{searchParams.get('q')}”
        </p>
      )}

      {tab === 'board' && (
        <TaskBoard
          tasks={visibleTasks}
          ownerName={ownerName}
          loading={loading}
          busyId={busyId}
          onToggle={handleToggle}
        />
      )}

      {tab === 'list' && !loading && (
        <TaskListView tasks={visibleTasks} ownerName={ownerName} busyId={busyId} onToggle={handleToggle} />
      )}

      {(tab === 'activity' || tab === 'files') && (
        <div className="flex flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-line py-16 text-center text-ink-soft">
          <AppIcon name={tab === 'activity' ? 'clock' : 'file'} size={28} />
          <p className="text-[15px] font-medium">{tab === 'activity' ? 'No activity yet' : 'No files yet'}</p>
        </div>
      )}
    </div>
  )
}

export default HomePage
