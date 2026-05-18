# TabTech — Frontend

React + TypeScript + Vite + Tailwind CSS for two user-facing surfaces:

1. **Captive portal** — what hotspot guests see when they connect
2. **Admin dashboard** — operator management UI

## Folder structure

```
frontend/
├── public/           Static assets (favicon, images)
├── src/
│   ├── admin/        Admin dashboard pages and components
│   ├── portal/       Captive portal pages and components
│   ├── shared/       Shared UI, hooks, types, API client
│   ├── App.tsx       Root router shell (placeholder)
│   ├── main.tsx      Application entry
│   └── index.css     Tailwind directives
├── index.html
├── vite.config.ts
└── tailwind.config.js
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (port 5173) |
| `npm run build` | Typecheck and production build |
| `npm run preview` | Preview production build |
| `npm run typecheck` | TypeScript only |

## Environment

Copy `.env.example` to `.env` and adjust values. Variables must be prefixed with `VITE_` to be exposed to the client.

## Phase 1 scope

Tooling and directory layout only. Business flows (vouchers, payments, MikroTik) will be added in later phases.

## Development

From the monorepo root:

```bash
npm install
npm run dev:frontend
```

Or from this directory:

```bash
npm run dev
```
