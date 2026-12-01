# NigerToday

NigerToday helps manage customer subscriptions, renewal dates, and reminder emails.

## What it includes

- A dashboard for customers and subscription status
- Customer records and renewal history
- Lists of expiring and expired subscriptions
- Email reminders before expiry and after a subscription expires
- JWT-based authentication

## Project structure

```text
backend/   Express API, MongoDB models, email service, and reminder job
frontend/  Next.js web application
```

## Requirements

- Node.js 20.9 or later
- MongoDB
- SMTP credentials to send reminder emails

## Run locally

### Backend

Create `backend/.env` with your local settings:

```env
NODE_ENV=development
PORT=3000
MONGODB_URL=mongodb://127.0.0.1:27017/nigertoday
JWT_SECRET=replace-with-a-long-random-value
FRONTEND_URL=http://localhost:3001

# Needed to test the protected reminder endpoint
CRON_SECRET=replace-with-a-random-value-at-least-16-characters-long

# Required for email delivery
SMTP_HOST=
SMTP_PORT=
SMTP_USERNAME=
SMTP_PASSWORD=
EMAIL_FROM=
```

Install dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

The API uses `http://localhost:3000` by default.

### Frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev -- --port 3001
```

The frontend uses `http://localhost:3000/api/v1` as its default API URL. To use a different API, create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
```

## Deploying to Vercel

Deploy the frontend and backend as separate Vercel projects:

- Frontend project root: `frontend`
- Backend project root: `backend`

Set `NEXT_PUBLIC_API_URL` on the frontend project to the backend URL followed by `/api/v1`.

Set these variables on the backend project:

- `NODE_ENV=production`
- `MONGODB_URL`
- `JWT_SECRET`
- `FRONTEND_URL` (the frontend origin, such as `https://your-site.vercel.app`)
- `CRON_SECRET`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, and `EMAIL_FROM` for email

Allow the Vercel backend to connect to your MongoDB deployment. Keep secrets in Vercel environment settings; do not commit them.

## Automatic reminders

Vercel reads `backend/vercel.json` and calls the protected reminder endpoint on its schedule. The endpoint is `/api/v1/cron/renewal-reminders`. Vercel uses UTC for schedules. The current schedule, `35 5 * * *`, means 11:35 AM in Dhaka; use `0 3 * * *` for 9:00 AM.

Set `CRON_SECRET` in Vercel. Vercel sends it in the request's `Authorization` header, and the backend checks it before sending reminders. Generate a value locally with:

```bash
openssl rand -hex 32
```

The reminder job sends emails 7, 3, and 1 day before expiry, and one day after expiry. It checks all eligible customers each time it runs.

## Useful commands

| Folder | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm run dev` | Start the API locally |
| `backend` | `npm run build` | Check backend entry-point syntax |
| `frontend` | `npm run dev` | Start the web app locally |
| `frontend` | `npm run lint` | Run ESLint |
| `frontend` | `npm run build` | Build the web app |
