from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_admin
from app.middleware.rate_limit import rate_limit
from app.services.analytics_service import get_analytics_summary, record_event

router = APIRouter(prefix='/api/v1/analytics', tags=['Analytics'])

ALLOWED_EVENTS = {'page_view', 'project_detail_click', 'live_demo_click', 'github_click', 'contact_submission'}


class EventCreate(BaseModel):
    event_type: str = Field(..., min_length=2, max_length=64)
    target: str | None = Field(default=None, max_length=255)


@router.post('/event', status_code=status.HTTP_201_CREATED, dependencies=[Depends(rate_limit(max_requests=60, window_seconds=60))])
def track_event(payload: EventCreate, db: Session = Depends(get_db)):
    if payload.event_type not in ALLOWED_EVENTS:
        return {'recorded': False}
    record_event(db, payload.event_type, payload.target)
    return {'recorded': True}


@router.get('/summary', dependencies=[Depends(get_current_admin)])
def analytics_summary(db: Session = Depends(get_db)):
    return {'events': get_analytics_summary(db)}
