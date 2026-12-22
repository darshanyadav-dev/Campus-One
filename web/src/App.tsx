import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import StatCard from './components/StatCard'
import TaskList from './components/TaskList'
import type { Task } from './types'


function App() {

  const [focus, setFocus] = useState('No focus')
  const [draftFocus, setDraftFocus] = useState('')
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Be disciplined', completed: false },
    { id: 2, title: 'Keep creating', completed: false },
  ])

  const [draftTask, setDraftTask] = useState('')



  function saveFocus(event: React.FormEvent) {
    event.preventDefault()

    if (draftFocus.trim() === '') {
      return
    }

    setFocus(draftFocus.trim())
    setDraftFocus('')
  }

  function addTask(event: React.FormEvent) {
    event.preventDefault()

    const newTask = draftTask.trim()

    if (newTask === '') {
      return
    }

    setTasks([
      ...tasks,
      { id: Date.now(), title: newTask, completed: false },
    ])
    setDraftTask('')
  }

  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task,
      ),
    )
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="content">
        <p className="eyebrow">DASHBOARD</p>
        <h1>Good morning</h1>
        <p>Choose one small thing to move forward today.</p>

        <div className="card-grid">
          <StatCard
            label="TODAY'S FOCUS"
            value={focus}
            detail="Choose one priority"
          />
          <StatCard
            label="TASKS DUE"
            value={String(tasks.length)}
            detail="Nothing due today"
          />
          <StatCard
            label="STUDY TIME"
            value="0m"
            detail="Start a focus session"
          />
        </div>

        <section className="focus-panel">
          <p className="eyebrow">TODAY'S INTENTION</p>
          <h2>What is your one focus?</h2>

          <form onSubmit={saveFocus}>
            <input
              value={draftFocus}
              onChange={(event) => setDraftFocus(event.target.value)}
              placeholder="For example: Finish my math assignment"
            />
            <button type="submit">Set focus</button>
          </form>
        </section>

        <section className="add-task-panel">
          <p className="eyebrow">TASKS</p>
          <h2>Add a task</h2>

          <form onSubmit={addTask}>
            <input
              value={draftTask}
              onChange={(event) => setDraftTask(event.target.value)}
              placeholder="What needs your attention?"
            />
            <button type="submit">Add task</button>
          </form>
        </section>

        <TaskList tasks={tasks} onToggleTask={toggleTask} />


      </main>
    </div>


  )
}

export default App