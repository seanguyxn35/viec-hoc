import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', { name: 'Thêm' }).click()
})

test('thêm một việc', async ({ page }) => {
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})

test('tải lại trang vẫn còn dữ liệu', async ({ page }) => {
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
})
