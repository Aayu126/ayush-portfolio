from fastapi import APIRouter, Query
from app.services.github_service import fetch_github_profile, fetch_github_repositories

router = APIRouter(prefix='/api/v1/github', tags=['GitHub'])


@router.get('/profile')
async def get_github_profile():
    return await fetch_github_profile()


@router.get('/repositories')
async def get_github_repositories(limit: int = Query(default=12, ge=1, le=30)):
    return await fetch_github_repositories(limit=limit)
