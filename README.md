# Edge Portfolio App (Cloudflare)

A fullstack Cloudflare starter matching your architecture diagram:
- React SPA (static assets)
- Hono API in a Worker
- D1 for projects and messages
- Turnstile verification on contact form

## 1) Prerequisites

- Node.js 20+
- Cloudflare account
- Wrangler CLI

```bash
npm install -g wrangler
wrangler login
```

## 2) Install dependencies

```bash
npm install
cd client && npm install && cd ..
```

## 3) Create D1 database

```bash
wrangler d1 create edge-portfolio-db
```

Copy the returned `database_id` into `wrangler.toml`.

## 4) Apply migrations

```bash
wrangler d1 migrations apply edge-portfolio-db --local
wrangler d1 migrations apply edge-portfolio-db --remote
```

## 5) Configure Turnstile

Create a Turnstile site in Cloudflare dashboard and set:

```bash
wrangler secret put TURNSTILE_SECRET_KEY
```

For frontend local development, create `client/.env`:

```env
VITE_TURNSTILE_SITE_KEY=your_turnstile_site_key
```

## 6) Build frontend and run Worker

```bash
cd client
npm run build
cd ..
npm run dev
```

App runs on `http://localhost:8787`.

## API Endpoints

- `GET /api/health`
- `GET /api/projects`
- `POST /api/contact`

## Deploy

```bash
cd client && npm run build && cd ..
npm run deploy
```