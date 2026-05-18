# TabTech — Backend

Node.js + Express + TypeScript API with PostgreSQL via Prisma.

## Folder structure

```
backend/
├── prisma/
│   └── schema.prisma    Database schema (models added in later phases)
├── src/
│   ├── index.ts         HTTP server entry
│   ├── routes/          Express route modules
│   ├── middleware/      Auth, validation, error handling (JWT later)
│   ├── services/        Business logic (MikroTik, payments later)
│   └── lib/             Shared utilities (e.g. Prisma client)
└── .env.example
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start API with hot reload (tsx) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled server |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database (dev) |
| `npm run db:migrate` | Create and apply migrations |
| `npm run db:studio` | Open Prisma Studio |

## Environment

Copy `.env.example` to `.env` and set `DATABASE_URL` to your PostgreSQL instance.

## Planned integrations (not in phase 1)

- **JWT** — admin and API authentication
- **MikroTik RouterOS API** — hotspot user/session control
- **Payments** — voucher purchase and billing webhooks

## Development

From the monorepo root:

```bash
npm install
cp .env.example .env   # from backend/ directory
npm run db:generate -w backend
npm run dev:backend
```

Health check: `GET http://localhost:3000/api/health`
