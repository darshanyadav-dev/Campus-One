import type { Task } from '../types'

type TaskListProps = {
  tasks: Task[]
  onToggleTask: (id: number) => void
}

function TaskList({ tasks, onToggleTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <section className="task-panel">
        <p className="eyebrow">TODAY</p>
        <h2>Your schedule is clear.</h2>
        <p>Add one task when you are ready.</p>
      </section>
    )
  }

  return (
    <section className="task-panel">
      <p className="eyebrow">TODAY</p>
      <h2>Tasks for today</h2>

      <ul className="task-list">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={task.completed ? 'completed-task' : ''}
          >
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />
              <span>{task.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TaskList