# Roles-based Login Demo (Node.js + React + TypeScript)

Minimal full‑stack app with a small Express API, sqlite database, image upload, and a React (Vite) frontend. In production, the backend serves the built frontend if `frontend/dist` exists.

---

## Prerequisites
- Node.js 18+
- npm 9+

---

## Install
- In project root:
  - `npm install`
- In frontend:
  - `cd frontend && npm install`

---

## Run (development)
- From the project root:
  - `npm run dev`
- This starts:
  - Backend: `http://localhost:4000`
  - Frontend (Vite dev): `http://localhost:5173`

The frontend uses the Vite dev server in development. API base is the backend at port 4000.

---

## Build and run (production-like)
- Build frontend:
  - `cd frontend && npm run build`
- Start backend (serves `frontend/dist` if present):
  - From project root:
    - `node --loader ts-node/esm backend/server.ts`

Optional: set `PORT` to change the backend port (default 4000).

Note: The root `start` script references a compiled file. Since the repo compiles TS with `noEmit`, prefer the command above to run the server, or adjust scripts to emit JS if desired.

---

## API
Base URL: `http://localhost:4000`

- POST `/api/login`
  - Content-Type: `multipart/form-data`
  - Fields:
    - `role` ("student" | "teacher")
    - `name` (string)
    - `password` (string)
    - `classID` (string, required only for `teacher`)
    - `photo` (file, optional)
  - Response: `{ success: boolean, message: string, photo?: string | null }`

- GET `/api/images`
  - Returns `{ success: boolean, images: string[] }` where entries are like `/uploads/<filename>`

- Static: `/uploads/*` serves uploaded images.

---

## Data & uploads
- Database: sqlite file under `backend/data/` (e.g., `demo.db`).
- Uploads directory: `backend/uploads/` (auto-created). Files are accessible at `/uploads/<filename>`.

---

## Project structure (high level)
- `backend/`
  - `server.ts` — Express app (serves API and static, and serves frontend build if present)
  - `routes/` — `login.ts`, `images.ts`
  - `middleware/` — `upload.ts` (multer config)
  - `db/` — sqlite database access
  - `uploads/` — runtime image uploads
  - `data/` — sqlite DB files
- `frontend/`
  - Vite React app; output to `frontend/dist`

---

## Scripts
- Root
  - `npm run dev` — run backend and frontend concurrently
  - `npm run dev:backend` — backend only (ts-node ESM)
  - `npm run dev:frontend` — frontend only (Vite dev)
  - `npm run build` — build frontend, type-check root TS
- Frontend
  - `npm run dev` — Vite dev
  - `npm run build` — type-check + Vite build to `dist`
  - `npm run preview` — preview built frontend

---

## Configuration
- `PORT` — backend port (default: 4000)

If `frontend/dist` exists, the backend will serve it at `/` in addition to the API routes.

## Test credentials
- Teacher - class `10A`
  `Alice / pass123`
- Student
  `Bob / pass123`