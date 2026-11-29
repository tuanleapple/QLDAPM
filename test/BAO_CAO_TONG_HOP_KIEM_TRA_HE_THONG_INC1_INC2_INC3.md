# BÁO CÁO TỔNG HỢP KIỂM TRA & NGHIỆM THU HỆ THỐNG (INCREMENT 1, 2 & 3 — BẢN BÀN GIAO)

**Dự án:** Hệ thống Quản lý Thực tập Sinh viên (SIMS) — Môn học CO3011  
**Sản phẩm bàn giao PBS:** `P12` — Báo cáo kết quả kiểm thử tổng hợp (đối chiếu bộ kịch bản `P11`)  
**Thời điểm chạy kiểm thử bản chốt:** `29/11/2026 22:15 (GMT+7)`  
**Nhánh & Commit bản bàn giao:** `main` @ `d44fabc` *(bao gồm PR #8 `3565285` và các bản vá ổn định `1032584`, `9b355ac`, `fb4843a`, `d44fabc`)*  
**Tài liệu `P11` / `P12` liên kết trực tiếp trong repo:**
- `P11` Increment 1 (49 TCs): [`test/increment1/TEST_CASES_A36_INCREMENT1.md`](increment1/TEST_CASES_A36_INCREMENT1.md) — Báo cáo vòng 1: [`test/increment1/BAO_CAO_KIEM_THU_A45_INCREMENT1.md`](increment1/BAO_CAO_KIEM_THU_A45_INCREMENT1.md)
- `P11` Increment 2 (40 TCs): [`test/increment2/TEST_CASES_A37_INCREMENT2.md`](increment2/TEST_CASES_A37_INCREMENT2.md) — Script & Báo cáo vòng 2: [`test/increment2/run-a54-tests.js`](increment2/run-a54-tests.js), [`test/increment2/BAO_CAO_KIEM_THU_A54_INCREMENT2_HOI_QUY.md`](increment2/BAO_CAO_KIEM_THU_A54_INCREMENT2_HOI_QUY.md)
- `P11` Increment 3 (Change Event & Ổn định `CP8`/`CP3`): [`test/increment3/TEST_CASES_INCREMENT3_STABILIZATION.md`](increment3/TEST_CASES_INCREMENT3_STABILIZATION.md)
- Đặc tả thiết kế & API: [`docs/backend-design.md`](../docs/backend-design.md), [`docs/api.md`](../docs/api.md), [`docs/frontend-integration.md`](../docs/frontend-integration.md)

---

## 1. TỔNG QUAN & KẾT LUẬN NGHIỆM THU BẢN CHỐT (`d44fabc`)

### 1.1. Tóm tắt kết quả theo từng Increment

| Giai đoạn | Phạm vi chức năng | Backend API | Frontend Web | Trạng thái nghiệm thu |
| :--- | :--- | :---: | :---: | :--- |
| **Increment 1 (`CP1`)** | Xác thực & phân quyền 4 vai trò (`FR1`), Đăng ký (`FR2`), Xét duyệt & phân công GVHD (`FR3`), Tiến độ (`FR4`) | **Đạt** *(46/49 TC trong A54; 2 ca Fail do kỳ vọng cũ của script, 1 ca Minor `FR2.2`)* | **Đạt** *(đã có đầy đủ UI quản trị Cán bộ: users, periods, enterprises, progress-tracking; đã nối API `/change-password`)* | **ĐẠT** *(0 lỗi Critical/Major mở)* |
| **Increment 2 (`CP2`)** | Nộp & tải báo cáo (`FR5`), Đánh giá Rubric DN & GVHD (`FR6`), Tổng hợp/điều chỉnh/chốt/công bố điểm & xuất CSV (`FR7`), E2E 5 bước | **Đạt 100%** *(40/40 TC A54 Pass; CSV xuất có UTF-8 BOM `\uFEFF`; hỗ trợ tên file tiếng Việt UTF-8)* | **Đạt** *(đã sửa tải file `/download`, sửa trọng số `40/30/30` ở bảng UI & CSV, nối chuông thông báo, thêm UI cấu hình Rubric `/officer/criteria`)* | **ĐẠT** *(0 lỗi Critical/Major mở)* |
| **Increment 3 (`CP8` / `CP3`)** | Ổn định & đóng toàn bộ lỗi Critical/Major, hỗ trợ chỉnh deadline đợt thực tập trên UI (`/officer/periods`), `next build` production, đồng bộ tài liệu chạy/demo (`README.md`) | **Đạt** *(35/35 Unit Test Pass; migration `AllowReregisterRejectedProfile` idempotent; build sạch)* | **Đạt** *(`next build --webpack` Pass 27/27 routes; `tsc` & `eslint` 0 lỗi)* | **ĐẠT ĐIỀU KIỆN BÀN GIAO** *(tính năng `FR8` Excel/CSV mức `Could` chốt thuộc Deferred Scope)* |

### 1.2. Đính chính kỹ thuật quan trọng đối chiếu giữa Báo cáo & Mã nguồn
1. **Thuật toán băm mật khẩu (`FR1` / `NFR1`):** Mã nguồn thực tế trong `backend/src/modules/auth/` sử dụng **`crypto.scrypt`** (Node.js built-in, salt 16-byte ngẫu nhiên, định dạng `salt:hash`), **không** dùng `bcrypt`. Kết quả `TC-FR1-10` xác nhận trực tiếp chuỗi băm `scrypt` trong bảng `users`.
2. **Mức độ hoàn thành `FR1`–`FR7`:** Các luồng nghiệp vụ cốt lõi `FR1`–`FR7` đều đã hoạt động end-to-end trên cả Backend và Frontend, không còn lỗi Critical/Major mở; tuy nhiên vẫn còn một số khiếm khuyết nhỏ mức **Minor** (liệt kê minh bạch tại Mục 4.2) và tính năng tùy chọn `FR8` (`Could`) được cắt giảm hợp lệ.
3. **Hiệu năng xuất CSV (`FR7.3`):** Phép đo thực tế trên bản chốt (`GET /api/internships/profiles/export.csv`, trả HTTP `200 OK` kèm UTF-8 BOM `\uFEFF`) đạt **`7 ms`** trên tập dữ liệu hồi quy A54 (4 hồ sơ). Hệ thống chưa chạy benchmark tải 300 sinh viên riêng biệt ở vòng này; con số đo thực tế trung bình của API danh sách (`TC-NFR-01`) là **`18 ms`** (ngưỡng yêu cầu $\le 3000\text{ ms}$).

---

## 2. BẰNG CHỨNG KIỂM THỬ THỰC TẾ TRÊN BẢN BÀN GIAO (`main` @ `d44fabc`)

### 2.1. Kiểm tra tĩnh, Unit Test, Lint & Build (chạy ngày `29/11/2026`)

| Hạng mục | Lệnh thực thi thực tế | Kết quả | Chi tiết quan sát |
| :--- | :--- | :---: | :--- |
| **Backend TypeScript Check** | `tsc --noEmit` trong `backend/` | **PASS** | `0` lỗi kiểu dữ liệu (`exit code 0`). |
| **Backend Production Build** | `nest build` trong `backend/` | **PASS** | Biên dịch sạch ra `backend/dist/` (`exit code 0`). |
| **Backend Unit Tests (Jest)** | `jest --config ./jest.config.js --runInBand` | **PASS** | **9/9 test suites pass, 35/35 tests pass** (`22.363 s`). |
| **Frontend TypeScript Check** | `tsc --noEmit` trong `frontend/` | **PASS** | `0` lỗi kiểu dữ liệu (`exit code 0`). |
| **Frontend ESLint** | `eslint app components lib types middleware.ts` | **PASS** | `0` errors, `0` warnings (`exit code 0`). |
| **Frontend Production Build** | `next build --webpack` trong `frontend/` | **PASS** | Compile `2.4 s`, TypeScript `2.1 s`, prerender thành công **27/27 routes** (`1267 ms`, `exit code 0`). *(Lưu ý: Next.js `16.4.3` hiển thị cảnh báo cần nâng cấp bản vá bảo mật).* |

### 2.2. Kiểm thử Tích hợp & Hồi quy Tự động (`node test/increment2/run-a54-tests.js`)

- **Thời gian thực thi:** `22:15:02 29/11/2026` trên commit `d44fabc`
- **Môi trường:** PostgreSQL 16 (`internship-management-postgres`, port `5432`, đủ 4 migrations), Backend NestJS (`http://localhost:3000/api`), Frontend Next.js (`http://localhost:3001`).

| Phân hệ kiểm thử | Tổng TC | Đạt (Pass) | Không đạt (Fail) | Tỷ lệ Đạt | Ghi chú chi tiết |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Hồi quy Increment 1 (`INC1`)** | **49** | **46** | **3** | **93.9%** | `TC-FR3-11` (tìm kiếm tên SV) đã **PASS** (`total=1`). 3 ca Fail: `TC-FR2-03` (`BUG-MIN-02`), `TC-FR2-07` & `TC-FR3-09` *(kỳ vọng cũ của script A54 thử `PATCH` hồ sơ `SUBMITTED`/`REJECTED`, trong khi hành vi chặn `PATCH` và cho tạo mới `POST` sau `REJECTED` là đúng SRS `FR2.4` & `BR1`)*. |
| **Chức năng mới Increment 2 (`INC2`)** | **40** | **40** | **0** | **100.0%** | **27/27 TC High PASS**, 11/11 Medium PASS, 2/2 Low PASS. `TC-E2E2-01` **PASS**. |
| **Tổng cộng (`run-a54-tests.js`)** | **89** | **86** | **3** | **96.6%** | Thời gian phản hồi đo được: Inc1 TB `18 ms`; Inc2 Upload `50 ms`, DN Submit `69 ms`, GV Submit `82 ms`. |

### 2.3. Kiểm chứng trực tiếp các bản vá Increment 3 (`TC-INC3-01` – `TC-INC3-07`)

| Mã TC (`P11`) | Lỗi liên kết | Cách kiểm chứng thực tế trên `d44fabc` | Kết quả thực tế | Trạng thái |
| :--- | :--- | :--- | :--- | :---: |
| **`TC-INC3-01`** | `BUG-CRIT-01` | Kiểm tra mã nguồn `submit-report/page.tsx#L157` & `supervisor/evaluate/[id]/page.tsx#L145` + `TC-FR5-07` | Cả 2 trang gọi `/reports/:id/download`; API trả `200 OK` cho SV/GVHD và `403` cho DN (`TC-SEC2-04`). | **PASS (ĐÃ ĐÓNG)** |
| **`TC-INC3-02`** | `BUG-CRIT-02` | HTTP Probe không cookie: `GET /enterprise/dashboard`, `GET /change-password` | Cả 2 route trả **`307 Temporary Redirect -> /login`**. | **PASS (ĐÃ ĐÓNG)** |
| **`TC-INC3-03`** | `BUG-CRIT-03` | Chạy `next build --webpack` trong `frontend/` sau khi bọc `<Suspense>` cho toàn bộ trang động `[id]` | Build thành công **27/27 routes** (`exit code 0`). | **PASS (ĐÃ ĐÓNG)** |
| **`TC-INC3-04`** | `BUG-MAJ-01` | Kiểm tra `change-password/page.tsx` + `TC-SEC2-06` | Đã nối `POST /auth/change-password`, đồng bộ validate & gợi ý UI `12–128` ký tự; `TC-SEC2-06` PASS. | **PASS (ĐÃ ĐÓNG)** |
| **`TC-INC3-05`** | `BUG-MAJ-02` | Kiểm tra `student/dashboard`, `submit-report`, `admin/result` | Trọng số `40% / 30% / 30%` đồng bộ cả bảng UI và header CSV; `reportDeadline`, `period`, `lastStatusReason` đã sửa. | **PASS (ĐÃ ĐÓNG)** |
| **`TC-INC3-06`** | `BUG-MAJ-03`, `BUG-MIN-01` | Chạy migration `1795520000000-AllowReregisterRejectedProfile.ts` + HTTP Probe `search=Nguyễn Minh Trần` và `search=2210001` | Migration áp dụng thành công (`WHERE status <> 'REJECTED'`); tìm theo tên SV trả `total=1`, theo MSSV trả `total=1`; `TC-FR3-11` PASS. | **PASS (ĐÃ ĐÓNG)** |
| **`TC-INC3-07`** | `BUG-MIN-06` | Kiểm tra `reports.service.ts` (`decodeOriginalName`), `reports.controller.ts` (RFC 5987 `filename*=UTF-8''`) + Probe CSV export | Decode `latin1 -> utf8` an toàn + header tải file UTF-8; CSV export trả `200 OK`, `hasUTF8BOM: true`, `7 ms`. | **PASS (ĐÃ ĐÓNG)** |

---

## 3. TRẠNG THÁI ĐÓNG CÁC LỖI CRITICAL & MAJOR (TỪ VÒNG TRƯỚC ĐẾN BẢN CHỐT)

| Mã lỗi | Mô tả ngắn | Commit khắc phục | Trạng thái hiện tại |
| :--- | :--- | :--- | :---: |
| **`BUG-CRIT-01`** | Sai URL tải báo cáo (`/content` $\rightarrow$ `/download`) | `3565285` (PR #8) | **ĐÃ ĐÓNG** |
| **`BUG-CRIT-02`** | Middleware bỏ sót `/enterprise/:path*` và `/change-password` | `3565285` (PR #8) | **ĐÃ ĐÓNG** |
| **`BUG-CRIT-03`** | Lỗi prerender `next build` do `use(params)` ngoài `<Suspense>` | `3565285`, `9b355ac` | **ĐÃ ĐÓNG** |
| **`BUG-MAJ-01`** | Trang `/change-password` tĩnh và lệch rule độ dài mật khẩu (`6`/`8` vs `12`) | `3565285`, `9b355ac` | **ĐÃ ĐÓNG** |
| **`BUG-MAJ-02`** | Lệch trọng số `30/20/50` vs `40/30/30` (UI & CSV), lệch `reportDeadline`/`period`/`lastStatusReason` | `3565285`, `9b355ac` | **ĐÃ ĐÓNG** |
| **`BUG-MAJ-03`** | SV bị `REJECTED` không tạo lại được hồ sơ trong cùng đợt (`BR1`) | `3565285`, `1032584` | **ĐÃ ĐÓNG** |
| **`BUG-MAJ-04`** | Thiếu giao diện Quản trị cho Cán bộ (`OFFICER`) | `3565285` (đã thêm `/officer/users`, `/periods`, `/enterprises`, `/criteria`, `/progress-tracking`) | **ĐÃ ĐÓNG** |
| **`BUG-MAJ-05`** | Chuông thông báo `AppHeader` không hoạt động & `/admin/application/[id]` là mock | `3565285` (đã nối API thông báo & thay mock `/admin/application/[id]`) | **ĐÃ ĐÓNG (phần chính)** *(xem mục 4.2 về 2 route mock cũ)* |
| **`BUG-MIN-01`** | Tìm kiếm hồ sơ không khớp tên SV & MSSV (`FR3.1`) | `fb4843a` | **ĐÃ ĐÓNG** |
| **`BUG-MIN-06`** | Lỗi font tên file báo cáo tiếng Việt & CSV thiếu UTF-8 BOM | `fb4843a` | **ĐÃ ĐÓNG** |

---

## 4. CÁC LỖI NHỎ & HẠNG MỤC CÒN MỞ (KNOWN ISSUES & DEFERRED SCOPE)

### 4.1. Hạng mục cắt giảm phạm vi (`Deferred Scope`)
- **`FR8` (`BUG-MIN-03`, mức ưu tiên `Could`):** Tính năng nhập hàng loạt tài khoản và doanh nghiệp từ file Excel/CSV chưa được triển khai ở Backend/Frontend và được ghi nhận ngoài phạm vi bàn giao theo nguyên tắc MoSCoW.

### 4.2. Các lỗi nhỏ mức Minor còn mở (không cản trở luồng nghiệp vụ chính 5 bước)

| Mã lỗi | Mô tả | Vị trí trong mã nguồn | Ghi chú / Hướng xử lý sau bàn giao |
| :--- | :--- | :--- | :--- |
| **`BUG-MIN-02`** | Form/DTO đăng ký thực tập chưa tách riêng trường `contactEmail`/`contactPhone` của người phụ trách DN và đề xuất DN mới (`FR2.2`, `TC-FR2-03`). | `backend/src/modules/internships/internships.dto.ts`<br>`frontend/app/student/register-intern/page.tsx` | SV chọn từ danh mục DN do Cán bộ quản lý (`/officer/enterprises`); có thể bổ sung thông tin liên hệ vào phần mô tả. |
| **`BUG-MIN-04`** | Một số sai lệch nhỏ so với SRS v1.0: (1) chỉ đăng nhập bằng Email, chưa hỗ trợ MSSV (`FR1.2`); (2) `SUPERVISOR` gọi `GET /evaluations/results/:id` trả `403` (SRS `4.9` cho xem SV phụ trách); (3) điểm tổng kết làm tròn 2 chữ số thập phân thay vì 1 (`BR6`); (4) chưa có API Cán bộ mở lại phiếu đánh giá đã nộp (`BR5`). | `backend/src/modules/auth/`, `evaluations/` | Không ảnh hưởng luồng E2E 5 bước; đưa vào backlog bảo trì. |
| **`BUG-MIN-05`** | (1) Next.js `16.4.3` có cảnh báo bản vá bảo mật; (2) 2 route cũ `/admin/progress-tracking` và `/supervisor/progress/[id]` vẫn còn file mock trong `frontend/app/` dù chức năng thật đã chuyển sang `/officer/progress-tracking` và modal trên `/supervisor/dashboard`; (3) Script `test/increment2/run-a54-tests.js` vẫn giữ kỳ vọng cũ cho `TC-FR2-07` và `TC-FR3-09`. | `frontend/package.json`<br>`frontend/app/admin/progress-tracking`<br>`frontend/app/supervisor/progress/[id]` | Cần nâng cấp bản vá Next.js, xóa 2 file route thừa và đồng bộ assertion của `TC-FR2-07`/`TC-FR3-09` trong đợt bảo trì kế tiếp. |
