# Blog-App

Proprietary, view only ("all rights reserved"). See LICENSE.

## Stack

- Root + `server/`: Node.js 20.19+ (ESM) + Express 5 + Mongoose 9 (MongoDB) + ioredis, EJS views, JWT/session auth. Entry `app.js`.
- `vue/`: Vue 3 + Vite 6 + Pinia + Vue Router + Tailwind CSS 4 (`@tailwindcss/vite`).

## Commands

Two npm projects: the repo root (backend) and `vue/` (frontend).

| Task | root (backend) | vue/ |
| --- | --- | --- |
| Install | `npm ci` | `npm ci` |
| Dev | `npm run dev` (nodemon) | `npm run dev` |
| Build | none | `npm run build` |
| Test | `npm test` (offline, no database required) | none |
| Typecheck | `npm run typecheck` (database config and models) | none |
| Lint | none | none |

The backend reads its config from `.env` (never commit it). No CI and no deploy setup yet.

## Layout (server/)

`config/`, `Models/`, `Services/`, `controllers/`, `middleware/`, `routes/`, `validators/`.

## Gotchas

- Keep Tailwind at 4.3+ in `vue/`: older `@tailwindcss/oxide` pulled in `tar` 7 (CVE-2026-140245).
