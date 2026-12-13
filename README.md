<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=28&pause=1000&color=FF5A36&center=true&vCenter=true&width=700&lines=Ayush+Chavan+%E2%80%94+Developer+Portfolio;Full-Stack+Developer+%26+AI%2FML+Engineer;React+18+%E2%80%A2+TypeScript+%E2%80%A2+FastAPI+%E2%80%A2+MySQL" alt="Typing SVG" />

<p align="center">
  A production-ready full-stack developer portfolio featuring a warm editorial UI, real deployed project showcases, and a secure FastAPI + MySQL backend.
</p>

<p align="center">
  <a href="https://github.com/Aayu126"><img src="https://img.shields.io/badge/GitHub-Aayu126-111111?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://linkedin.com/in/ayush-chavan-b2557335b"><img src="https://img.shields.io/badge/LinkedIn-Ayush_Chavan-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <img src="https://img.shields.io/badge/Location-Mumbai%2C%20Maharashtra-FF5A36?style=for-the-badge" alt="Location" />
</p>

</div>

---

## Tech Stack

### Frontend
![React 18](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

### Backend & Database
![Python 3.13](https://img.shields.io/badge/Python_3.13-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy_2.0-D71F00?style=for-the-badge&logo=sqlalchemy&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT_Auth-111111?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Pytest](https://img.shields.io/badge/Pytest-0A9EDC?style=for-the-badge&logo=pytest&logoColor=white)

---

## Key Features

- **Editorial Design System**: Warm paper (`#f6f2ea`) & deep ink (`#111111`) light mode default with a persistent dark mode (`#121212` / `#f3efe7`) toggle, `Plus Jakarta Sans` + `JetBrains Mono` typography, and `3px 3px 0` hard-offset shadows.
- **Real Project Showcases**: 8 verified projects (**Suedo Atelier**, **Calyx AI**, **Ai_Security_Engineer**, **CINEORA**, **Interior Design Studio**, **FlyElite**, **Vedha Style**, **Course App**) with real screenshots, `● LIVE` badges, and interactive case-study modals.
- **Experience & Building Journey**: Vertical timeline separating professional experience (*The Bin Tech*, *Neelambari Estate Stays*) from independent engineering builds.
- **FastAPI Backend**:
  - `POST /api/v1/contact` — Validated, rate-limited, honeypot-protected contact form with DB persistence & Resend email notifications.
  - `GET /api/v1/projects` & `/featured` & `/{slug}` — Dynamic project endpoints.
  - `GET /api/v1/github/profile` & `/repositories` — Cached GitHub API proxy with graceful fallback.
  - `POST /api/v1/admin/login` — JWT-authenticated admin routes with `bcrypt` hashing and rate limiting.
  - `POST /api/v1/analytics/event` & `GET /api/v1/analytics/summary` — Lightweight first-party analytics.

---

## Project Structure

```text
ayush-portfolio/
├── public/                     # Static assets & downloadable resume PDF
├── src/
│   ├── assets/images/          # Profile photo & real project screenshots
│   ├── components/             # Modular React sections (Navbar, Hero, Projects, etc.)
│   ├── data/                   # Verified profile, skills, and project metadata
│   ├── lib/api.ts              # Reusable API client (VITE_API_BASE_URL)
│   └── index.css               # Design tokens & editorial utility classes
├── backend/
│   ├── app/
│   │   ├── core/               # Config, SQLAlchemy database, JWT & bcrypt security
│   │   ├── middleware/         # Sliding-window IP rate limiter
│   │   ├── models/             # Project, ContactMessage, AdminUser, VisitorEvent
│   │   ├── routers/            # Contact, Projects, GitHub, Analytics, Admin
│   │   ├── schemas/            # Pydantic v2 request/response models
│   │   ├── services/           # Resend email, GitHub cache, analytics
│   │   └── tests/              # Pytest API & auth test suite
│   ├── requirements.txt
│   └── .env.example
├── DEPLOYMENT.md               # Vercel, Render/Railway & Managed MySQL guide
└── package.json
```

---

## Quick Start

### 1. Frontend
```bash
npm install
npm run dev
```

### 2. Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate      # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### 3. Run Tests & Build
```bash
# Backend tests
cd backend && .\.venv\Scripts\python -m pytest -v

# Frontend TypeScript check & production build
npm run build
```

---

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for configuring **Vercel** (Frontend), **Render / Railway** (Backend), and **Managed MySQL** environment variables.
