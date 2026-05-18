# TabTech Captive Portal

Production-oriented captive portal platform for ISP and hotspot operators under the **TabTech** brand.

This monorepo is organized for a phased rollout. **Phase 1** establishes folder layout, tooling, and environment templates only — no voucher, payment, or MikroTik logic yet.

## Repository layout

| Path | Purpose |
|------|---------|
| [`frontend/`](./frontend/) | React + Vite + TypeScript + Tailwind — admin dashboard and end-user captive portal UI |
| [`backend/`](./backend/) | Node.js + Express + TypeScript + PostgreSQL + Prisma API |
| [`docs/`](./docs/) | Architecture notes, runbooks, and API documentation |

## Prerequisites

- **Node.js** 20 or newer
- **npm** 10+ (workspaces)
- **PostgreSQL** 15+ (for backend, when you connect the database)

## Quick start

From the repository root:

```bash
npm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Start development servers (in separate terminals or use workspace scripts):

```bash
npm run dev:backend
npm run dev:frontend
```

## Planned capabilities (later phases)

- JWT-based authentication for admin and API clients
- MikroTik RouterOS API integration for hotspot control
- Voucher and session management
- Payment provider integration

## License

Proprietary — TabTech. Update as needed for your organization.
