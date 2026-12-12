# Mavlo Studio

**Websites, made simple.**

Mavlo is evolving into a visual HTML website editor. The editor frontend is deployed on GitHub Pages; the API is a separate Node.js service.

## Editor direction

- Semantic HTML element library rather than premade website-section presets
- Visual element previews and an HTML element guide
- Free-position canvas elements with X/Y, dimensions and layer-order controls
- Nested layout elements and HTML export
- Rounded editor UI, transitions and selection feedback
- Multi-page projects, local project library, undo/redo and import/export

The editor is still under active development. Free-positioning and nesting are an early implementation; full Figma-grade transforms, snapping, multi-select and reliable responsive constraints are not complete yet.

## Frontend

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
npm run build
```

GitHub Pages deploys the Vite frontend using the workflow in `.github/workflows/deploy.yml`.

## Backend API

The backend lives in `backend/` and uses Express, Prisma and PostgreSQL.

### Included API

- `GET /api/health` — service health
- `GET /api/search?q=...` — public website discovery (published public projects only)
- `POST /api/projects/:id/publish` — publish an owned project to a unique Mavlo slug
- `GET /api/admin/overview` — platform statistics (ADMIN/OWNER)
- `GET /api/admin/users?q=...` — user search (ADMIN/OWNER)
- `PATCH /api/admin/users/:id` — suspend/restore or change roles (OWNER only)
- `POST /api/auth/register` — create an account
- `POST /api/auth/login` — sign in
- `GET /api/me` — current account
- `GET /api/projects` — list the signed-in user's projects
- `POST /api/projects` — create a project
- `GET /api/projects/:id` — read an owned project
- `PUT /api/projects/:id` — update an owned project
- `DELETE /api/projects/:id` — delete an owned project

Passwords are hashed with bcrypt. Auth uses signed bearer tokens. Project reads and writes are scoped to the authenticated owner. The API includes request validation, rate limiting on authentication routes, security headers and a 1 MB JSON body limit.

### Run the API locally

Requirements: Node.js 20+ and PostgreSQL.

```bash
cd backend
npm install
```

Copy `.env.example` to `.env`, then set `DATABASE_URL`, a random `JWT_SECRET` of at least 32 characters, and `FRONTEND_ORIGIN`.

```bash
npm run db:generate
npm run db:push
npm run dev
```

The API will listen on port 4000 by default.

### Deploy the API

Deploy the `backend` directory as a separate Node web service (for example, on Render). Set the build command to `npm install && npm run db:generate && npm run db:push`, and the start command to `npm start`. Configure the environment variables from `.env.example` in the hosting dashboard. Use a managed PostgreSQL database and a strong unique JWT secret.

Do not commit `.env`, database credentials or JWT secrets.

## Current integration status

The API foundation and database schema are in the repository, but the React editor has not yet been connected to account sign-in or cloud project sync. The current project library still stores data locally in the browser. The API now includes public project search, slug publishing, and role-protected admin endpoints. The React editor is still not connected to account sign-in, cloud project sync, publishing, search, or admin pages. The owner role must be assigned securely in the database before owner-only controls can be used. Hosting, database provisioning, public website rendering, custom domains, payments, and collaboration still require further services and integration.
