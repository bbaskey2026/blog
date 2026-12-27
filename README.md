# blog

## Deploying to Vercel

Deploy the frontend and backend as two separate Vercel projects from this repository:

- Set the frontend project's Root Directory to `frontend`. Use `npm run build` as the build command and `dist` as the output directory.
- Set the backend project's Root Directory to `backend`. Vercel detects the exported Express app in `app.js`.
- The backend root (`/`) returns a JSON welcome message, and `/healthz` reports readiness after MongoDB connects.

The package scripts can deploy either project after the Vercel CLI has linked that directory:

```powershell
Set-Location frontend
npm run vercel:deploy

Set-Location ..\backend
npm run vercel:deploy
```

In the backend project's Vercel Environment Variables, configure `MONGO_URI` and a newly generated `JWT_SECRET`. Set `JWT_EXPIRES_IN`, `ADMIN_EMAILS`, and `NODE_ENV=production` as needed. Do not commit `.env` files.

In the frontend project's Vercel Environment Variables, set `VITE_API_URL` to the backend deployment origin, for example `https://your-backend.vercel.app` (without a trailing slash), then redeploy the frontend.

Blog uploads currently use local disk storage. Vercel's function filesystem is not persistent, so use an object-storage provider before relying on uploads in production.
