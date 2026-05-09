# Permanent Deployment Guide

This project has two deployable services:

- `backend/`: Node.js, Express, Mongoose API
- `frontend/`: Vue 3, Vite SPA

Recommended production stack:

- Database: MongoDB Atlas
- Backend: Render Web Service
- Frontend: Vercel
- Source control: GitHub

## 1. MongoDB Atlas

Create an Atlas cluster and database user, then copy the connection string.

Use this value as `MONGO_URI` in the backend service:

```env
MONGO_URI=mongodb+srv://user:password@cluster.example.mongodb.net/farm-finance?retryWrites=true&w=majority
```

In Atlas Network Access, allow Render to connect. For a simple first deploy, use `0.0.0.0/0`, then tighten it later if your hosting plan supports fixed outbound IPs.

## 2. Backend on Render

Create a new Render Web Service from the GitHub repo.

If Render detects `render.yaml`, use the blueprint. Otherwise set:

```text
Root Directory: backend
Build Command: npm ci
Start Command: npm start
Health Check Path: /api/health
```

Environment variables:

```env
NODE_ENV=production
MONGO_URI=<MongoDB Atlas connection string>
CLIENT_URL=<frontend production URL>
```

After deploy, verify:

```text
https://<render-service>.onrender.com/api/health
```

## 3. Frontend on Vercel

Create a new Vercel project from the same GitHub repo.

Settings:

```text
Root Directory: frontend
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

Environment variable:

```env
VITE_API_URL=https://<render-service>.onrender.com/api
```

Deploy the frontend, then copy the Vercel production URL back into Render as `CLIENT_URL`.

Redeploy the backend once after updating `CLIENT_URL`.

## 4. Updates After Code Changes

Use this flow:

```bash
git add .
git commit -m "Update orchard finance"
git push
```

Render and Vercel will auto-deploy from GitHub.

## 5. Production Checks

Before pushing:

```bash
cd frontend
npm run build
```

Check backend health:

```bash
curl https://<backend-domain>/api/health
```

Performance checks:

- Frontend bundle size: check `npm run build` output.
- Frontend real-user speed: enable Vercel Speed Insights or run Lighthouse.
- Backend response time/errors: check Render logs and metrics.
- Database load: check MongoDB Atlas metrics and slow queries.

## Notes

Do not commit real `.env` files. Commit only `.env.example` files.

For production security, set `CLIENT_URL` to the exact frontend domain instead of `*`.
