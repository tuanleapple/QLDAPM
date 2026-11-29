# Hệ thống Quản lý Thực tập Sinh viên (SIMS)

Hệ thống Quản lý Thực tập Sinh viên (Student Internship Management System — môn học CO3011) gồm **Backend REST API** (NestJS + TypeScript + TypeORM + PostgreSQL) và **Frontend Web** (Next.js 16 + React 19 + Tailwind CSS v4) được tổ chức dạng monorepo (`npm workspaces`).

## Kiến trúc & Công nghệ

- **Backend (`backend/`):** NestJS, TypeScript, TypeORM, PostgreSQL 16, Swagger (`/api/docs`), lưu trữ file báo cáo riêng tư (`REPORT_STORAGE_DIR`).
  - Đọc code để trình bày: [luồng Controller → Service → Repository và ví dụ gửi hồ sơ/tính điểm](docs/code-walkthrough.md).
- **Frontend (`frontend/`):** Next.js 16 (App Router), React 19, Tailwind CSS v4, phân quyền 4 vai trò (`STUDENT`, `OFFICER`, `SUPERVISOR`, `ENTERPRISE_REP`).
- **Kiểm thử (`test/`):** Đặc tả test case Increment 1 & 2, kịch bản kiểm thử tự động và báo cáo kiểm thử.

---

## Yêu cầu môi trường

- **Node.js 20+** (khuyến nghị dùng `.nvmrc`: `nvm install && nvm use`)
- **npm 9+**
- **Docker Desktop** hoặc **Docker Engine** (để chạy PostgreSQL 16 local)

> **Lưu ý trên Windows:** Tránh đặt thư mục dự án trong đường dẫn chứa ký tự `&` (ví dụ `C:\Users\A&B\...`) vì các wrapper `.cmd` của `npm` có thể bị lỗi khi phân tách lệnh.

---

## Cài đặt & Khởi chạy nhanh

Tất cả lệnh dưới đây chạy tại **thư mục gốc của repository**.

### 1. Cài đặt dependencies (cả Backend và Frontend)

```bash
npm install
```

### 2. Cấu hình môi trường

```bash
# Linux / macOS / Git Bash
cp -n backend/.env.example backend/.env
```

```powershell
# Windows PowerShell
if (!(Test-Path backend\.env)) { Copy-Item backend\.env.example backend\.env }
```

Điều chỉnh các biến trong `backend/.env` nếu cần (mặc định `PORT=3000`, `CORS_ORIGIN=http://localhost:3001`, `DATABASE_NAME=internship_management_dev`). **Không commit file `.env`.**

Frontend mặc định gọi API tại `http://localhost:3000/api` (có thể ghi đè bằng biến môi trường `NEXT_PUBLIC_API_URL` trong `frontend/.env.local`).

### 3. Khởi động PostgreSQL

```bash
docker compose --env-file backend/.env up -d postgres
```

PostgreSQL dùng named volume `internship_postgres_data` để giữ dữ liệu khi container dừng.

### 4. Chạy migration & nạp dữ liệu demo (thủ công)

```bash
npm --prefix backend run migration:run
npm --prefix backend run seed
```

- Migration không tự chạy khi ứng dụng khởi động; không bật `synchronize: true`.
- Lệnh `seed` chỉ chạy trên database local/test có tên kết thúc bằng `_dev`, `_development` hoặc `_test` (xem thêm [`docs/testing-api.md`](docs/testing-api.md)).

### 5. Chạy Backend và Frontend

**Cách 1 — Chạy riêng từng terminal (khuyến nghị để đảm bảo Frontend chạy đúng cổng `3001` khớp `CORS_ORIGIN`):**

```bash
# Terminal 1: Backend (http://localhost:3000/api)
npm --prefix backend run start:dev

# Terminal 2: Frontend (http://localhost:3001)
npm --prefix frontend run dev -- -p 3001
```

**Cách 2 — Chạy đồng thời từ thư mục gốc** *(đã cấu hình sẵn Backend cổng `3000` và Frontend cổng `3001` trong `package.json`)*:

```bash
npm run dev
```

### Các địa chỉ truy cập chính

- **Frontend Web:** http://localhost:3001
- **Backend API base URL:** `http://localhost:3000/api`
- **Backend Health check:** http://localhost:3000/api/health
- **Swagger API Docs:** http://localhost:3000/api/docs

*(URL gốc `http://localhost:3000/` không có route nên trả `404 Cannot GET /`; luôn dùng prefix `/api`).*

---

## Tài khoản Demo & Kịch bản Demo (Luồng 5 bước)

Sau khi chạy `npm --prefix backend run seed`, tất cả tài khoản demo dùng chung mật khẩu: **`LocalDemo!2026`**

| Vai trò | Email đăng nhập | Đường dẫn chính |
| :--- | :--- | :--- |
| **Sinh viên (`STUDENT`)** | `student01@example.test` *(nháp `DRAFT`)*, `student02@example.test` | `/student/dashboard`, `/student/register-intern`, `/student/progress`, `/student/submit-report` |
| **Cán bộ quản lý (`OFFICER`)** | `officer01@example.test`, `officer02@example.test` | `/officer/dashboard`, `/officer/periods`, `/officer/enterprises`, `/officer/criteria`, `/officer/users`, `/officer/progress-tracking`, `/admin/result` |
| **Giảng viên hướng dẫn (`SUPERVISOR`)** | `supervisor01@example.test` .. `supervisor03@example.test` | `/supervisor/dashboard`, `/supervisor/evaluate/[id]` |
| **Đại diện Doanh nghiệp (`ENTERPRISE_REP`)** | `representative01@example.test` .. `representative03@example.test` | `/enterprise/dashboard`, `/enterprise/progress/[id]`, `/enterprise/evaluate/[id]` |

### Luồng Demo 5 bước xuyên suốt
1. **Đăng ký thực tập (SV):** Đăng nhập `student01@example.test` $\rightarrow$ `/student/register-intern` $\rightarrow$ chọn đợt đang mở (`API Demo — registration open`), doanh nghiệp (`API Demo Company North`), nhập vị trí và ngày nằm trong khoảng thời gian của đợt $\rightarrow$ Lưu nháp & Nộp hồ sơ (`SUBMITTED`).
2. **Xét duyệt & Phân công GVHD (CB):** Đăng nhập `officer01@example.test` $\rightarrow$ `/officer/dashboard` $\rightarrow$ Phê duyệt (`APPROVED`) kèm phân công `Demo Supervisor 1`.
3. **Cập nhật & Theo dõi tiến độ (SV / GVHD / DN):**
   - SV vào `/student/progress` nộp báo cáo tiến độ tuần.
   - GVHD (`supervisor01@example.test`) vào `/supervisor/dashboard` xem tiến độ và gửi nhận xét.
   - DN (`representative01@example.test`) vào `/enterprise/dashboard` $\rightarrow$ **Tiến độ** xem quá trình thực tập.
4. **Nộp báo cáo cuối kỳ (SV):** SV vào `/student/submit-report` upload file `.pdf` hoặc `.docx` ($\le 10\text{ MB}$); GVHD và SV có thể tải lại file trực tiếp qua Private Storage (`/api/reports/:id/download`), còn DN bị chặn (`403`).
5. **Chấm điểm Rubric, Chốt & Công bố kết quả (DN / GVHD / CB / SV):**
   - DN chấm phiếu doanh nghiệp (`40%`) tại `/enterprise/evaluate/[id]` và nộp.
   - GVHD tải báo cáo, chấm điểm Quá trình (`30%`) & Báo cáo (`30%`) tại `/supervisor/evaluate/[id]` và nộp.
   - CB vào `/admin/result` kiểm tra điểm tự động tổng hợp, điều chỉnh kèm lý do (nếu cần), bấm **Chốt (`Finalize`)** và **Công bố (`Publish`)**.
   - SV đăng nhập lại `/student/dashboard` xem điểm chính thức và nhận thông báo trên chuông thông báo.

---

## Kiểm tra chất lượng & Kiểm thử

```bash
# Backend
npm --prefix backend run lint:check
npm --prefix backend exec tsc -- --noEmit
npm --prefix backend run build
npm --prefix backend test -- --runInBand

# Frontend
npm --prefix frontend run lint
npm --prefix frontend exec tsc -- --noEmit
npm --prefix frontend run build -- --webpack

# Kiểm thử tích hợp & hồi quy (khi Backend & Frontend đang chạy)
node test/increment2/run-a54-tests.js
```

---

## Cấu trúc dự án

```text
.
├── backend/
│   ├── src/                # Logic API NestJS, entity, migration, guard/RBAC
│   ├── test/unit/          # Unit test nghiệp vụ (Jest)
│   └── tools/              # Script seed dữ liệu demo & bootstrap officer
├── frontend/
│   ├── app/                # Next.js App Router (student, officer, admin, supervisor, enterprise)
│   ├── components/         # Layout (AppHeader, AppSidebar) & UI components
│   ├── lib/                # API client & Auth context
│   ├── types/              # TypeScript interfaces khớp API
│   └── middleware.ts       # Bảo vệ route theo phiên đăng nhập
├── docs/                   # Đặc tả thiết kế, API contract & hướng dẫn tích hợp
├── test/                   # Đặc tả test case, script kiểm thử & báo cáo QA
├── docker-compose.yml      # PostgreSQL 16 development service
├── package.json            # Monorepo workspaces & scripts
└── README.md
```

## Tài liệu tham khảo

- Thiết kế & yêu cầu Backend: [`docs/backend-design.md`](docs/backend-design.md), [`docs/backend-requirements.md`](docs/backend-requirements.md)
- API Contract & hướng dẫn tích hợp Frontend: [`docs/api.md`](docs/api.md), [`docs/frontend-integration.md`](docs/frontend-integration.md)
- Hướng dẫn test API & Swagger: [`docs/testing-api.md`](docs/testing-api.md)
- Tài liệu kiểm thử & báo cáo tổng hợp (P11/P12): [`test/README.md`](test/README.md), [`test/BAO_CAO_TONG_HOP_KIEM_TRA_HE_THONG_INC1_INC2_INC3.md`](test/BAO_CAO_TONG_HOP_KIEM_TRA_HE_THONG_INC1_INC2_INC3.md)
