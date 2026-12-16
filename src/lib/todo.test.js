import { describe, it, expect } from 'vitest'
import { createTask, toggleTask, removeTask, filterTasks, countRemaining } from './todo'

const tasks = [
  { id: 'a', title: 'A', done: false },
  { id: 'b', title: 'B', done: true },
]

describe('createTask', () => {
  it('từ chối 0 ký tự', () => expect(() => createTask('')).toThrow())
  it('từ chối tên chỉ có khoảng trắng', () => expect(() => createTask('   ')).toThrow())
  it('chấp nhận đúng 1 ký tự', () => expect(createTask('a').title).toBe('a'))
  it('chấp nhận đúng 100 ký tự', () => expect(createTask('a'.repeat(100)).title).toHaveLength(100))
  it('từ chối 101 ký tự', () => expect(() => createTask('a'.repeat(101))).toThrow())
  it('bỏ khoảng trắng hai đầu', () => expect(createTask('  Mua sữa  ').title).toBe('Mua sữa'))
})

describe('thao tác trên danh sách', () => {
  it('toggleTask đổi trạng thái và không sửa mảng gốc', () => {
    expect(toggleTask(tasks, 'a')[0].done).toBe(true)
    expect(tasks[0].done).toBe(false)
  })
  it('removeTask xóa đúng việc', () => {
    expect(removeTask(tasks, 'a')).toEqual([tasks[1]])
  })
  it('filterTasks lọc theo 3 chế độ', () => {
    expect(filterTasks(tasks, 'all')).toHaveLength(2)
    expect(filterTasks(tasks, 'active')).toEqual([tasks[0]])
    expect(filterTasks(tasks, 'done')).toEqual([tasks[1]])
  })
  it('countRemaining đếm việc chưa xong', () => {
    expect(countRemaining(tasks)).toBe(1)
    expect(countRemaining([])).toBe(0)
  })
})
