# SIMS — Backend API (NestJS)

Backend REST API của **Hệ thống Quản lý Thực tập Sinh viên (SIMS)**, xây dựng bằng **NestJS**, **TypeScript**, **TypeORM** và **PostgreSQL 16**.

> Để cài đặt và chạy toàn bộ hệ thống (PostgreSQL + Backend + Frontend), xem [`../README.md`](../README.md).

## Cấu hình môi trường

Sao chép file mẫu và chỉnh sửa biến môi trường nếu cần (không commit `.env`):

```bash
cp -n .env.example .env
```

## Khởi động Database, Migration & Seed

Chạy tại thư mục `backend/`:

```bash
docker compose -f ../docker-compose.yml --env-file .env up -d postgres
npm run migration:run
npm run seed
```

## Chạy cục bộ (Development)

```bash
npm run start:dev
```

- **API base URL:** `http://localhost:3000/api`
- **Health check:** http://localhost:3000/api/health
- **Swagger Docs:** http://localhost:3000/api/docs

## Kiểm tra chất lượng & Unit Test

```bash
npm run lint:check
npx tsc --noEmit
npm run build
npm test -- --runInBand
```

## Tài liệu kỹ thuật

- Kiến trúc & thiết kế Backend: [`../docs/backend-design.md`](../docs/backend-design.md)
- Đặc tả API & hướng dẫn test Swagger: [`../docs/api.md`](../docs/api.md), [`../docs/testing-api.md`](../docs/testing-api.md)
- Luồng xử lý code (Controller → Service → Repository): [`../docs/code-walkthrough.md`](../docs/code-walkthrough.md)
