# Thợ Nhà — Frontend

Ứng dụng React cho nền tảng kết nối khách hàng và thợ sửa chữa tại nhà.

Frontend cung cấp giao diện riêng cho khách hàng, thợ và quản trị viên, kết nối REST API và STOMP WebSocket của backend Thợ Nhà.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?logo=reactrouter&logoColor=white)


## Features

**Customers**
- Đăng nhập, đăng ký, xem tổng quan và quản lý hồ sơ
- Tạo yêu cầu sửa chữa với danh mục, địa chỉ, thời gian và hình ảnh
- Theo dõi trạng thái yêu cầu, báo giá, thanh toán, chat và đánh giá
- Gửi khiếu nại và theo dõi yêu cầu bảo hành
- Xem vị trí thợ trong luồng công việc

**Workers**
- Đăng ký và nộp hồ sơ thợ
- Nhận yêu cầu mới và cập nhật tiến độ công việc
- Quản lý lịch, dashboard, thu nhập, đánh giá và ví
- Xử lý bảo hành và theo dõi bản đồ công việc

**Admin**
- Quản lý người dùng và duyệt hồ sơ thợ
- Quản lý danh mục, ví, hoa hồng, khiếu nại và thống kê

## Tech stack

| Area | Technology |
|---|---|
| Framework | React 19 |
| Routing | React Router 7 |
| Build tool | Vite 8 |
| HTTP client | Axios |
| Realtime | `@stomp/stompjs` |
| Form | Formik, Yup |
| UI | Bootstrap 5, React Bootstrap, Lucide React |
| Notification | React Toastify |

## Architecture

```mermaid
flowchart LR
    USER[Người dùng] --> APP[React SPA]
    APP -->|REST /api/v1| API[Spring Boot API]
    APP <-->|STOMP /ws| API
    APP -->|map tiles| MAP[Goong Maps]
```

## Project structure

```text
src/
├── api/          REST clients, Axios và STOMP
├── areas/        Routing customer, worker, admin
├── auth/         Session và kiểm tra quyền route
├── components/   Components dùng chung và theo vai trò
├── pages/        Màn hình chính
├── layouts/      Layout cấp cao
├── styles/       Bootstrap và CSS giao diện/responsive
├── validation/   Schema validation Formik/Yup
├── utils/        Formatting, geo, notify và stepper
└── firebase/     Firebase configuration
```

## Getting started

### Prerequisites

- Node.js 20 trở lên
- npm
- Backend Thợ Nhà đang chạy hoặc backend công khai



| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Base URL REST API |
| `VITE_WS_URL` | Endpoint STOMP WebSocket |
| `VITE_GOONG_MAPTILES_KEY` | API key Goong dùng cho map tiles |


### Run

```bash
cd fe/thonha-fe
npm install
npm run dev
```

Vite bật HTTPS qua `vite-plugin-mkcert`. URL development thường là `https://localhost:5173`.

Vite proxy các request:

- `/api` tới `http://localhost:8080`
- `/ws` tới `ws://localhost:8080`

## Tests and build

```bash
npm run lint
npm run build
npm run preview
```


## Routing

| Route | Audience |
|---|---|
| `/` | Landing page và khu vực khách hàng |
| `/auth` | Đăng nhập và đăng ký |
| `/worker/*` | Hồ sơ, dashboard, thu nhập, ví và bảo hành thợ |
| `/admin/*` | Dashboard quản trị |

Các route bắt buộc đăng nhập hoặc role `WORKER`/`ADMIN` được bảo vệ bởi `RequireAuth`.

## API and WebSocket

`src/api/axiosClient.js`
- Thêm access token vào header `Authorization`
- Bóc `data` từ `ApiResponse`
- Tự refresh access token khi nhận `401`
- Chuẩn hóa lỗi thành `Error` có `code`, `errors` và `status`

`src/api/socket.js`
- Tạo kết nối STOMP dùng chung
- Tự refresh token trước reconnect
- Hỗ trợ subscription theo user/topic
- Tự đăng ký lại sau khi reconnect
