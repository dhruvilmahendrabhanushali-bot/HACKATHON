# Edge Portfolio App

## Overview
This app follows a Cloudflare edge-first architecture: a React SPA is served as static assets, a Hono Worker exposes API routes, D1 stores projects and contact messages, and Turnstile blocks bot submissions.

## System Diagram
```mermaid
graph LR
    U[User Browser] -->|Visit site| SPA[Static Assets React SPA]
    SPA -->|POST contact form| API[Workers Hono API]
    API -->|verify token| TS[Turnstile]
    API -->|store message / read projects| D1[(D1 SQLite DB)]
    API -->|JSON response| SPA
```

## Services Used
| Service | Purpose | Binding Name |
|---|---|---|
| Workers + Static Assets | API + frontend hosting | `ASSETS` |
| D1 | Projects + contact messages | `DB` |
| Turnstile | Bot verification for contact form | `TURNSTILE_SECRET_KEY` |

## Project Structure
```text
.
+-- client/
¦   +-- public/
¦   ¦   +-- _redirects
¦   +-- src/
¦   ¦   +-- components/
¦   ¦   ¦   +-- ContactForm.tsx
¦   ¦   ¦   +-- ProjectList.tsx
¦   ¦   +-- api.ts
¦   ¦   +-- App.tsx
¦   ¦   +-- main.tsx
¦   ¦   +-- styles.css
¦   +-- index.html
¦   +-- package.json
¦   +-- tsconfig.json
¦   +-- vite.config.ts
+-- migrations/
¦   +-- 0001_init.sql
+-- src/
¦   +-- domains/
¦   ¦   +-- contact/
¦   ¦   ¦   +-- routes.ts
¦   ¦   +-- projects/
¦   ¦       +-- routes.ts
¦   +-- lib/
¦   ¦   +-- turnstile.ts
¦   +-- index.ts
+-- package.json
+-- tsconfig.json
+-- wrangler.toml
+-- README.md
```

## Data Flow
1. Browser loads SPA from Worker static assets.
2. SPA calls `/api/projects` to render project cards.
3. User submits contact form with Turnstile token.
4. Worker verifies token with Turnstile and inserts message into D1.
5. Worker returns structured JSON to the SPA.

## Domain Map
| Domain | Responsibility | DB Tables |
|---|---|---|
| projects | Read-only public project listing | `projects` |
| contact | Intake + anti-bot verification | `messages` |

## Environment Setup
| Environment | API URL | Database |
|---|---|---|
| Local | `http://localhost:8787/api` | Local D1 |
| Production | `https://<worker>.workers.dev/api` | Remote D1 |