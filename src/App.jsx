import { useEffect, useState } from 'react'
import { createTask, countRemaining, toggleTask, removeTask } from './lib/todo'
import { loadTasks, saveTasks } from './lib/storage'

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  useEffect(() => saveTasks(tasks), [tasks])

  function add(e) {
    e.preventDefault()
    try {
      setTasks([...tasks, createTask(title)])
      setTitle('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main>
      <h1>Việc cần làm</h1>
      <form onSubmit={add}>
        <label htmlFor="title">Tên công việc</label>
        <div className="row">
          <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
          <button>Thêm</button>
        </div>
      </form>
      {error && <p role="alert">{error}</p>}
      <p>Còn {countRemaining(tasks)} việc</p>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => setTasks(toggleTask(tasks, t.id))} />
              {t.title}
            </label>
            <button onClick={() => setTasks(removeTask(tasks, t.id))}>Xóa</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
