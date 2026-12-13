# Deployment Guide — Ayush Portfolio

## 1. Frontend (Vercel)
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_WEB3FORMS_KEY` — Public Web3Forms access key (if using Web3Forms)
  - `VITE_API_BASE_URL` — Deployed FastAPI backend URL (e.g. `https://api.yourdomain.com`)

## 2. Backend (Render / Railway)
- **Root Directory**: `backend`
- **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Health Check Path**: `/health`
- **Environment Variables**:
  - `ENVIRONMENT=production`
  - `DEBUG=false`
  - `DATABASE_URL=mysql+pymysql://<user>:<password>@<host>:3306/<db>`
  - `JWT_SECRET_KEY=<32+ char random secret>`
  - `CORS_ORIGINS=https://your-vercel-domain.vercel.app`
  - `RESEND_API_KEY=<your_resend_api_key>`
  - `CONTACT_RECIPIENT_EMAIL=ayushchavan1980@gmail.com`
  - `GITHUB_USERNAME=Aayu126`
