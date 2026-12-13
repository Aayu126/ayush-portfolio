from sqlalchemy import func
from sqlalchemy.orm import Session
from app.models.visitor import VisitorEvent


def record_event(db: Session, event_type: str, target: str | None = None) -> VisitorEvent:
    event = VisitorEvent(event_type=event_type, target=target)
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


def get_analytics_summary(db: Session) -> dict[str, int]:
    rows = (
        db.query(VisitorEvent.event_type, func.count(VisitorEvent.id))
        .group_by(VisitorEvent.event_type)
        .all()
    )
    return {event_type: count for event_type, count in rows}
