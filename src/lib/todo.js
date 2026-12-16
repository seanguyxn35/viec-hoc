export function createTask(title) {
  const name = title.trim()
  if (!name) throw new Error('Tên công việc không được để trống')
  if (name.length > 100) throw new Error('Tên công việc tối đa 100 ký tự')
  return { id: crypto.randomUUID(), title: name, done: false }
}

export const toggleTask = (tasks, id) =>
  tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))

export const removeTask = (tasks, id) => tasks.filter((t) => t.id !== id)

export const filterTasks = (tasks, filter) =>
  filter === 'all' ? tasks : tasks.filter((t) => t.done === (filter === 'done'))

export const countRemaining = (tasks) => tasks.filter((t) => !t.done).length
