# Thợ Nhà — Frontend

A React application for a platform that connects customers with at-home repair professionals.

The frontend provides separate interfaces for customers, workers, and administrators, and connects to the Thợ Nhà backend's REST APIs and STOMP WebSocket.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?logo=reactrouter&logoColor=white)

## Features

**Customers**
- Sign in, register, view the dashboard, and manage profiles
- Create repair requests with categories, addresses, schedules, and images
- Track request status, quotations, payments, chat, and reviews
- Submit complaints and track warranty requests
- View the worker's location throughout the job workflow

**Workers**
- Register and submit a worker profile
- Receive new requests and update job progress
- Manage schedules, the dashboard, income, reviews, and wallets
- Handle warranty work and track jobs on a map

**Administrators**
- Manage users and approve worker applications
- Manage categories, wallets, commissions, complaints, and statistics

## Tech stack

| Area | Technology |
|---|---|
| Framework | React 19 |
| Routing | React Router 7 |
| Build tool | Vite 8 |
| HTTP client | Axios |
| Realtime | `@stomp/stompjs` |
| Forms | Formik, Yup |
| UI | Bootstrap 5, React Bootstrap, Lucide React |
| Notifications | React Toastify |

## Architecture

```mermaid
flowchart LR
    USER[User] --> APP[React SPA]
    APP -->|REST /api/v1| API[Spring Boot API]
    APP <-->|STOMP /ws| API
    APP -->|map tiles| MAP[Goong Maps]
```

## Project structure

```text
src/
├── api/          REST clients, Axios, and STOMP
├── areas/        Customer, worker, and administrator routes
├── auth/         Sessions and route authorization checks
├── components/   Shared and role-specific components
├── pages/        Main screens
├── layouts/      Top-level layouts
├── styles/       Bootstrap and responsive UI styles
├── validation/   Formik/Yup validation schemas
├── utils/        Formatting, geolocation, notifications, and steppers
└── firebase/     Firebase configuration
```

## Getting started

### Prerequisites

- Node.js 20 or later
- npm
- A running Thợ Nhà backend, or access to the public backend

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | REST API base URL |
| `VITE_WS_URL` | STOMP WebSocket endpoint |
| `VITE_GOONG_MAPTILES_KEY` | Goong API key used for map tiles |

### Run

```bash
cd fe/thonha-fe
npm install
npm run dev
```

Vite enables HTTPS through `vite-plugin-mkcert`. The usual development URL is `https://localhost:5173`.

The Vite proxy forwards requests as follows:

- `/api` to `http://localhost:8080`
- `/ws` to `ws://localhost:8080`

## Tests and build

```bash
npm run lint
npm run build
npm run preview
```

## Routing

| Route | Audience |
|---|---|
| `/` | Landing page and customer area |
| `/auth` | Sign-in and registration |
| `/worker/*` | Worker profiles, dashboard, income, wallet, and warranty requests |
| `/admin/*` | Administration dashboard |

Routes that require authentication or the `WORKER`/`ADMIN` role are protected by `RequireAuth`.

## API and WebSocket

`src/api/axiosClient.js`
- Adds the access token to the `Authorization` header
- Unwraps `data` from `ApiResponse`
- Automatically refreshes the access token on `401` responses
- Normalizes errors into an `Error` object with `code`, `errors`, and `status` fields

`src/api/socket.js`
- Creates a shared STOMP connection
- Refreshes the token before reconnecting
- Supports subscriptions by user or topic
- Re-registers subscriptions after reconnecting
