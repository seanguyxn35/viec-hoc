# Báo cáo thực hành CI/CD với GitHub Actions và Vercel

## Thông tin

| | |
|---|---|
| Họ và tên | Nguyễn Thanh Hải |
| MSSV | 24520440 |
| Repo GitHub | https://github.com/seanguyxn35/viec-hoc |
| Website production | https://viec-hoc-smoky.vercel.app |

Phạm vi: Phần 1–4 (bắt buộc). Không làm phần mở rộng A, B. App của bài thực hành 2 được giữ ở nhánh [`lab2`](https://github.com/seanguyxn35/viec-hoc/tree/lab2).

Ghi chú về ảnh: ảnh trang GitHub và website là ảnh chụp trang thật; ảnh nền tối là output thật của lệnh trong terminal (hoặc kết quả GitHub API) được kết xuất thành ảnh.

## Phần 1: website và test

Ứng dụng Todo Vite + React, đủ F1–F6. Logic là hàm thuần trong `src/lib/todo.js`.

| Mức | File | Số test |
|---|---|---:|
| Unit (có biên 0, 1, 100, 101 ký tự) | `src/lib/todo.test.js` | 10 |
| Giao diện (integration) | `src/App.test.jsx` | 7 |
| E2E (Chromium) | `e2e/todo.spec.js` | 5 |

![npm test](images/p1-npm-test.png)

![npm run test:e2e](images/p1-npm-test-e2e.png)

## Phần 2: GitHub Actions

Workflow: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml), hai job `unit-and-build` → `e2e`.

Lần chạy xanh: https://github.com/seanguyxn35/viec-hoc/actions/runs/49751357533

![Workflow xanh](images/p2-workflow-xanh.png)

Thực nghiệm: [PR #1](https://github.com/seanguyxn35/viec-hoc/pull/1) cố ý đổi "Còn 1 việc" thành "Còn 2 việc". CI báo đỏ, job `e2e` bị bỏ qua do `needs`. PR đã được đóng, không merge.

![CI báo đỏ](images/p2-pr-do.png)

Dòng log chỉ ra test sai (`src/App.test.jsx:18`):

![Log test thất bại](images/p2-log-test-sai.png)

## Phần 3: bảo vệ nhánh main

Quy tắc cho `main`: bắt buộc pull request (0 người duyệt), bắt buộc hai check `unit-and-build` và `e2e`, nhánh phải cập nhật với `main`, áp dụng cả với admin. Cấu hình đọc lại từ GitHub API:

![Cấu hình bảo vệ nhánh](images/p3-bao-ve-nhanh.png)

Thử push thẳng lên `main`, GitHub từ chối:

![Push thẳng bị từ chối](images/p3-push-thang-bi-tu-choi.png)

PR #1 khi test đỏ, GitHub không cho merge:

![Merge bị khóa](images/p3-merge-bi-khoa.png)

Pull request đã merge sau khi CI xanh:

- [#2 F2: đánh dấu hoàn thành](https://github.com/seanguyxn35/viec-hoc/pull/2)
- [#3 F3: xóa công việc](https://github.com/seanguyxn35/viec-hoc/pull/3)
- [#4 F4: lọc Tất cả / Chưa xong / Đã xong](https://github.com/seanguyxn35/viec-hoc/pull/4)
- [#5 Đổi tiêu đề trang](https://github.com/seanguyxn35/viec-hoc/pull/5)

![Danh sách PR đã merge](images/p3-pr-da-merge.png)

## Phần 4: Vercel

| Loại | Link |
|---|---|
| Preview của PR #5 | https://viec-hoc-git-feature-doi-tieu-de-thanh-hais-projects-f8fd954d.vercel.app (Vercel mặc định yêu cầu đăng nhập để xem preview) |
| Production | https://viec-hoc-smoky.vercel.app |

**Thời gian đo được từ lúc merge PR #5 đến lúc production đổi tiêu đề: 18 giây** (đo bằng script gọi production mỗi 3 giây).

Production trước khi merge:

![Production trước](images/p4-production-truoc.png)

Production sau khi merge:

![Production sau](images/p4-production-sau.png)
