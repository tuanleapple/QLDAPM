# SIMS — Frontend Web (Next.js)

Giao diện Web của **Hệ thống Quản lý Thực tập Sinh viên (SIMS)**, xây dựng bằng **Next.js 16 (App Router)**, **React 19** và **Tailwind CSS v4**.

> Để cài đặt và chạy toàn bộ hệ thống (PostgreSQL + Backend + Frontend), xem [`../README.md`](../README.md).

## Cấu hình môi trường

Mặc định Frontend kết nối Backend API tại `http://localhost:3000/api`. Nếu cần đổi URL API, tạo file `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Chạy cục bộ (Development)

Chạy tại thư mục `frontend/` (cổng `3001` để khớp `CORS_ORIGIN=http://localhost:3001` của Backend):

```bash
npm run dev -- -p 3001
```

Truy cập: **http://localhost:3001**

## Kiểm tra chất lượng & Build

```bash
npm run lint
npx tsc --noEmit
npm run build -- --webpack
```

## Các nhóm màn hình chính (`app/`)

- **Xác thực:** `/login`, `/register`, `/change-password`
- **Sinh viên (`STUDENT`):** `/student/dashboard`, `/student/register-intern`, `/student/progress`, `/student/submit-report`
- **Cán bộ quản lý (`OFFICER`):** `/officer/dashboard`, `/officer/periods`, `/officer/enterprises`, `/officer/criteria`, `/officer/users`, `/officer/progress-tracking`, `/admin/application/[id]`, `/admin/result`
- **Giảng viên hướng dẫn (`SUPERVISOR`):** `/supervisor/dashboard`, `/supervisor/evaluate/[id]`
- **Đại diện Doanh nghiệp (`ENTERPRISE_REP`):** `/enterprise/dashboard`, `/enterprise/progress/[id]`, `/enterprise/evaluate/[id]`

## Tài liệu tích hợp

- Hướng dẫn tích hợp màn hình & API: [`../docs/frontend-integration.md`](../docs/frontend-integration.md)
- Đặc tả API Backend: [`../docs/api.md`](../docs/api.md)
