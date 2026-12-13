from collections import defaultdict
import time
from fastapi import HTTPException, Request, status

# Simple in-memory sliding-window rate limiter per client IP + route key
_requests: dict[str, list[float]] = defaultdict(list)


def rate_limit(max_requests: int = 5, window_seconds: int = 60):
    def dependency(request: Request) -> None:
        client_ip = request.client.host if request.client else 'unknown'
        key = f'{request.url.path}:{client_ip}'
        now = time.monotonic()
        cutoff = now - window_seconds

        _requests[key] = [ts for ts in _requests[key] if ts > cutoff]
        if len(_requests[key]) >= max_requests:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail='Too many requests. Please try again later.',
            )
        _requests[key].append(now)

    return dependency
