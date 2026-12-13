# Ayush Chavan — Developer Portfolio

Full-stack developer portfolio built with **React 18, TypeScript, Vite, Tailwind CSS, Framer Motion**, and a **FastAPI + SQLAlchemy + MySQL** backend.

## Architecture

- **Frontend (`src/`)**: Warm editorial design system (`#f6f2ea` / `#111111` / `#ff5a36`) with light mode default, dark mode toggle, responsive layout, real project screenshots, and Web3Forms / FastAPI contact integration.
- **Backend (`backend/`)**: FastAPI REST API with JWT admin authentication, bcrypt password hashing, rate limiting, cached GitHub API proxy, first-party analytics, and MySQL/SQLite support.

## Local Development

### Frontend
```bash
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Deployment
See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel (Frontend), Render/Railway (Backend), and Managed MySQL setup.
