# FSD-40-Conditional Escalation Management System — Frontend

Escalation Desk is the frontend for the FSD-40-Conditional Escalation Management System.

React and Vite frontend for **Escalation Desk**, a conditional escalation
case-management app. Reporters submit cases with a severity level; a case is
**escalated automatically when a condition is met** — its severity reaches the
configured threshold, or it waits longer than the configured response time
without being resolved. Escalated cases move out of the handler queue into the
escalation manager's queue.

## Live deployment

- Frontend: https://escalation-management-frontend.vercel.app
- Backend API: https://final-project-zldf.onrender.com
- API docs (Swagger): https://final-project-zldf.onrender.com/api/docs
- Backend repo: https://github.com/DHANUSH4061/Escalation-Management

Note: the backend runs on a free tier and may take a few seconds to wake up
on the first request after being idle.

## Roles and workflow

- **REPORTER** — registers, submits cases (title, description, severity 1–5),
  and tracks their status and any escalation.
- **HANDLER** — works the open, unescalated queue: starts work on a case
  (`OPEN` → `IN_PROGRESS`) and resolves it (`RESOLVED`).
- **ESCALATION_MANAGER** — reviews cases that were conditionally escalated
  (by severity threshold or response-time timeout) and resolves them.

Authentication uses a JWT bearer token returned by the backend and stored in
`localStorage`; the token is sent as `Authorization: Bearer <token>` on API
calls. Each role is routed to its own dashboard (`/reporter`, `/handler`,
`/escalation`), and route guards keep guests on the login/register pages.

## Run locally

```sh
npm install
npm run dev
```

The frontend talks to `http://localhost:5050` by default. To use another
backend, set `VITE_API_URL` in a local `.env` file (see `.env.example`):

```sh
VITE_API_URL=http://localhost:5050
```

`VITE_API_URL` is the backend base URL with no trailing slash; API paths such
as `/api/auth/login` are appended to it. Both `npm run dev` and
`npm run preview` also proxy `/api` to `http://localhost:5050`.

## Deploy to Vercel

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL` set to the deployed backend base URL
  (`https://final-project-zldf.onrender.com`), without a trailing slash.
  If it is not set, the app falls back to that Render backend automatically
  on non-localhost hosts, so the deployed site still works.
- `vercel.json` configures SPA route rewrites so direct links such as `/login`
  load correctly.

The backend and MongoDB database must be deployed separately for login and
issue-management features to work.
