import time
from typing import Any
import httpx
from app.core.config import get_settings

_cache: dict[str, tuple[float, Any]] = {}


def _get_cached(key: str, ttl: int) -> Any | None:
    entry = _cache.get(key)
    if entry and (time.monotonic() - entry[0]) < ttl:
        return entry[1]
    return None


def _set_cached(key: str, value: Any) -> None:
    _cache[key] = (time.monotonic(), value)


async def fetch_github_profile() -> dict[str, Any]:
    settings = get_settings()
    cache_key = f'profile:{settings.GITHUB_USERNAME}'
    cached = _get_cached(cache_key, settings.GITHUB_CACHE_TTL_SECONDS)
    if cached is not None:
        return cached

    url = f'https://api.github.com/users/{settings.GITHUB_USERNAME}'
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            res = await client.get(url, headers={'Accept': 'application/vnd.github+json'})
            res.raise_for_status()
            data = res.json()
            result = {
                'login': data.get('login'),
                'name': data.get('name'),
                'bio': data.get('bio'),
                'public_repos': data.get('public_repos', 0),
                'followers': data.get('followers', 0),
                'html_url': data.get('html_url'),
            }
            _set_cached(cache_key, result)
            return result
    except httpx.HTTPError:
        return {
            'login': settings.GITHUB_USERNAME,
            'name': 'Ayush Chavan',
            'bio': None,
            'public_repos': 0,
            'followers': 0,
            'html_url': f'https://github.com/{settings.GITHUB_USERNAME}',
            'fallback': True,
        }


async def fetch_github_repositories(limit: int = 12) -> list[dict[str, Any]]:
    settings = get_settings()
    cache_key = f'repos:{settings.GITHUB_USERNAME}:{limit}'
    cached = _get_cached(cache_key, settings.GITHUB_CACHE_TTL_SECONDS)
    if cached is not None:
        return cached

    url = f'https://api.github.com/users/{settings.GITHUB_USERNAME}/repos?sort=updated&per_page={limit}'
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            res = await client.get(url, headers={'Accept': 'application/vnd.github+json'})
            res.raise_for_status()
            repos = res.json()
            result = [
                {
                    'id': r.get('id'),
                    'name': r.get('name'),
                    'description': r.get('description'),
                    'language': r.get('language'),
                    'stargazers_count': r.get('stargazers_count', 0),
                    'forks_count': r.get('forks_count', 0),
                    'html_url': r.get('html_url'),
                    'homepage': r.get('homepage'),
                    'updated_at': r.get('updated_at'),
                }
                for r in repos
            ]
            _set_cached(cache_key, result)
            return result
    except httpx.HTTPError:
        return []
