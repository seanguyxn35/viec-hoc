import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, beforeEach } from 'vitest'
import App from './App'

beforeEach(() => localStorage.clear())

async function add(name) {
  const user = userEvent.setup()
  render(<App />)
  if (name) await user.type(screen.getByLabelText('Tên công việc'), name)
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
}

it('thêm việc mới và cập nhật bộ đếm', async () => {
  await add('Mua sữa')
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})

it('tên rỗng thì hiện lỗi và không thêm', async () => {
  await add('')
  expect(screen.getByRole('alert')).toHaveTextContent('không được để trống')
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('tên 101 ký tự thì hiện lỗi và không thêm', async () => {
  await add('a'.repeat(101))
  expect(screen.getByRole('alert')).toHaveTextContent('tối đa 100')
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('đọc lại danh sách đã lưu trong localStorage', () => {
  localStorage.setItem('todos', JSON.stringify([{ id: '1', title: 'Đã lưu', done: false }]))
  render(<App />)
  expect(screen.getByText('Đã lưu')).toBeInTheDocument()
})

it('đánh dấu hoàn thành thì bộ đếm giảm', async () => {
  await add('Học bài')
  await userEvent.click(screen.getByRole('checkbox', { name: 'Học bài' }))
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('bấm Xóa thì việc biến mất', async () => {
  await add('Việc thừa')
  await userEvent.click(screen.getByRole('button', { name: 'Xóa' }))
  expect(screen.queryByText('Việc thừa')).not.toBeInTheDocument()
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})
