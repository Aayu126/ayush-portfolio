from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import get_settings
from app.core.database import Base, engine
from app.routers import admin, analytics, contact, github, projects

settings = get_settings()
settings.validate_production_secrets()

# Ensure tables exist in development; use Alembic migrations in production
if settings.ENVIRONMENT == 'development':
    Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.APP_NAME,
    version='1.0.0',
    docs_url='/docs' if settings.ENVIRONMENT != 'production' else None,
    redoc_url='/redoc' if settings.ENVIRONMENT != 'production' else None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allow_headers=['Authorization', 'Content-Type'],
)

app.include_router(contact.router)
app.include_router(projects.router)
app.include_router(github.router)
app.include_router(analytics.router)
app.include_router(admin.router)


@app.get('/health', tags=['Health'])
def health_check():
    return {'status': 'ok', 'environment': settings.ENVIRONMENT}
