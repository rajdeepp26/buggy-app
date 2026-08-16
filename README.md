# Buggy App (App 1)

Local Express + TypeScript service with intentionally seeded bugs and NDJSON logging.


Run (after installing deps):

```bash
cd buggy-app
npm install
npm run dev   # requires ts-node-dev
```

Endpoints:
- `GET /orders/:id/average` — seeded bug when `id=0` (empty items)
- `GET /users/:id/profile` — seeded null pointer when `id=0` (missing address)
- `GET /external/items` — seeded bad downstream response handling
- `GET /health` — basic health check

Logs are written to `logs/app.log` in NDJSON format. Incoming requests are logged with `requestId`, method, route, params, query and body to aid the self-healing assistant.

See `.env.example` for environment configuration.
