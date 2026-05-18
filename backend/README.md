# TabTech — Backend

Node.js + Express + TypeScript API with PostgreSQL (Supabase) via Prisma.

## Architecture (Phase 3)

The backend follows a layered structure so features can grow without tangling HTTP, business logic, and data access.

```
src/
├── server.ts              # Process entry — listen, graceful shutdown
├── app.ts                 # Express app factory — middleware + routes
├── config/
│   └── env.ts             # Validated environment (Zod, fail-fast)
├── lib/
│   ├── prisma.ts          # Database client singleton
│   └── logger.ts          # Pino structured logging
├── middleware/
│   ├── error.middleware.ts
│   └── notFound.middleware.ts
├── routes/                # Route definitions (wire URLs → controllers)
├── controllers/           # HTTP handlers (req/res only)
├── services/              # Shared business / integration logic
├── modules/               # Feature areas (auth, vouchers, plans, …)
├── utils/                 # apiResponse, asyncHandler
└── types/                 # Shared TypeScript types (AppError, etc.)
```

### Request flow

```
Client
  → middleware (helmet, cors, json, morgan)
  → /api/v1 routes
  → controller (asyncHandler)
  → [future: service → prisma]
  → apiResponse
  → error middleware (if thrown)
```

### Feature modules (future)

Each folder under `modules/` will own its routes, controllers, services, and validators:

| Module | Responsibility |
|--------|----------------|
| `auth/` | JWT login, guards |
| `admin/` | Admin user management |
| `plans/` | Internet packages |
| `vouchers/` | Codes, activation, expiry |
| `payments/` | MoMo, card, transactions |
| `routers/` | MikroTik RouterOS API |
| `sessions/` | Client MAC/IP sessions |

Register new routers in `routes/index.ts` under `/api/v1`.

## Environment setup

1. Copy the template (if needed):

   ```bash
   cp .env.example .env
   ```

2. Set **Supabase Direct connection** in `DATABASE_URL` (see Phase 2 notes in comments inside `.env.example`).

3. Optional until those features ship:
   - `JWT_SECRET` — min 32 characters (required when `NODE_ENV=production`)
   - `MIKROTIK_HOST`, `MIKROTIK_USER`, `MIKROTIK_PASSWORD`

`.env` is gitignored — never commit secrets.

## Database (Supabase)

From the **monorepo root**:

```bash
npm run db:generate -w backend
npm run db:migrate -w backend
npm run db:seed -w backend
```

Verify plans in Prisma Studio:

```bash
npm run db:studio -w backend
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server with hot reload (`tsx watch`) |
| `npm run build` | Compile TypeScript → `dist/` |
| `npm start` | Run production build |
| `npm run typecheck` | TypeScript check only |
| `npm run lint` | ESLint on `src/` |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Apply migrations |
| `npm run db:seed` | Seed default plans |
| `npm run db:studio` | Prisma Studio GUI |

## Startup

From monorepo root:

```bash
npm install
npm run dev:backend
```

From `backend/`:

```bash
npm run dev
```

### Health check

```http
GET http://localhost:3000/api/v1/health
```

Example response:

```json
{
  "success": true,
  "message": "Success",
  "data": {
    "status": "ok",
    "service": "tabtech-captive-portal-api",
    "environment": "development",
    "timestamp": "2026-05-18T12:00:00.000Z",
    "uptime": 12.345
  }
}
```

## Production build

```bash
npm run build -w backend
npm run start -w backend
```

## Planned (later phases)

- JWT authentication (`modules/auth`)
- Voucher and payment flows
- MikroTik integration (`modules/routers`)
- REST CRUD for plans, vouchers, sessions
