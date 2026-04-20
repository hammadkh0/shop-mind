# ShopMind

ShopMind is an AI-first ecommerce web application (monorepo) with a React Router v7 SSR frontend and a NestJS backend. This repository currently contains only the project skeleton and a hardcoded homepage UI.

> Note: AI (LangGraph + Claude) integration is **not implemented yet** — only stubs/placeholders exist.

## Monorepo structure

```text
shop-mind/
  apps/
    web/   # React Router v7 (framework mode, SSR)
    api/   # NestJS
  docker/
    nginx/
  docker-compose.yml
  docker-compose.dev.yml
  .env.example
```

## How to run with Docker (prod-like)

1. Create a local `.env` (copy from `.env.example`) and fill in:
   - `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` (used by Postgres)
   - `DATABASE_URL`, `REDIS_URL`, `PORT`, `NODE_ENV` (used by apps)
2. Build and start everything:

```bash
docker compose up --build
```

Then open `http://localhost/`.

## How to run locally in dev mode (no nginx)

Start infra (Postgres + Redis):

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up postgres redis
```

In separate terminals:

```bash
cd apps/api && npm install && npm run dev
```

```bash
cd apps/web && npm install && npm run dev
```

- Web: `http://localhost:3000`
- API: `http://localhost:3001/api`

OR

Run this command:
```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

