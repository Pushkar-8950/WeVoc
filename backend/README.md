# Wevoc Backend

Node.js, Express, MongoDB, and Socket.IO backend service for the Wevoc platform.

## 🚀 Running Backend

```bash
# In development (with nodemon)
npm run dev

# In production
npm start
```

## ⚙️ Environment Variables
Check `.env.example` for required environment variables:
- `PORT`
- `CORS_ORIGIN`
- `MONGODB_URI`
- `ACCESS_TOKEN_SECRET` / `REFRESH_TOKEN_SECRET`
- `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET`

`CORS_ORIGIN` accepts a comma-separated list of frontend origins. In Render, set it
to your Vercel site origin (for example, `https://we-nmcq2ly5p-tyuio.vercel.app`).
Do not include a path; the backend normalizes trailing slashes.
