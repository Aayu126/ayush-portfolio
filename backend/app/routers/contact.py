from fastapi import APIRouter, Depends, Request, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.middleware.rate_limit import rate_limit
from app.models.contact import ContactMessage
from app.schemas.contact import ContactCreate
from app.services.analytics_service import record_event
from app.services.email_service import send_contact_notification

router = APIRouter(prefix='/api/v1/contact', tags=['Contact'])


@router.post('', status_code=status.HTTP_201_CREATED, dependencies=[Depends(rate_limit(max_requests=5, window_seconds=60))])
async def submit_contact(payload: ContactCreate, request: Request, db: Session = Depends(get_db)):
    if payload.botcheck:
        # Silently accept honeypot triggers without storing or emailing
        return {'success': True, 'message': 'Message received.'}

    client_ip = request.client.host if request.client else None
    msg = ContactMessage(
        name=payload.name.strip(),
        email=payload.email.strip(),
        subject=payload.subject.strip(),
        message=payload.message.strip(),
        ip_address=client_ip,
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)

    record_event(db, 'contact_submission', target=payload.subject.strip()[:100])
    email_sent = await send_contact_notification(msg.name, msg.email, msg.subject, msg.message)

    return {
        'success': True,
        'id': msg.id,
        'email_sent': email_sent,
        'message': 'Thanks for reaching out! Your message has been saved.',
    }
