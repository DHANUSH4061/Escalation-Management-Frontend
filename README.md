# Escalation Management Frontend

React and Vite frontend for the Escalation Management case management app.

## Run locally

```sh
npm install
npm run dev
```

The frontend uses `http://localhost:5050` as its API by default. To use another
backend, set `VITE_API_URL` in a local `.env` file.

## Deploy to Vercel

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL` set to the deployed backend base URL,
  without a trailing slash
- `vercel.json` configures SPA route rewrites so direct links such as `/login`
  load correctly.

The backend and MongoDB database must be deployed separately for login and
issue-management features to work.
