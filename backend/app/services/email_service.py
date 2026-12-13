import httpx
from app.core.config import get_settings


async def send_contact_notification(name: str, email: str, subject: str, message: str) -> bool:
    settings = get_settings()
    if not settings.RESEND_API_KEY:
        return False

    payload = {
        'from': 'Portfolio Contact <onboarding@resend.dev>',
        'to': [settings.CONTACT_RECIPIENT_EMAIL],
        'subject': f'[Portfolio] {subject}',
        'text': f'From: {name} <{email}>\n\n{message}',
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            res = await client.post(
                'https://api.resend.com/emails',
                headers={'Authorization': f'Bearer {settings.RESEND_API_KEY}'},
                json=payload,
            )
            return res.status_code in (200, 201)
    except httpx.HTTPError:
        return False
