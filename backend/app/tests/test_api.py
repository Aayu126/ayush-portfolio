from fastapi.testclient import TestClient
from app.core.database import Base, SessionLocal, engine
from app.core.security import hash_password
from app.main import app
from app.models.admin import AdminUser
from app.models.project import Project

Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)

client = TestClient(app)


def _seed_admin_and_project():
    db = SessionLocal()
    try:
        if not db.query(AdminUser).filter(AdminUser.email == 'admin@example.com').first():
            db.add(AdminUser(email='admin@example.com', hashed_password=hash_password('StrongPass123!')))
        if not db.query(Project).filter(Project.slug == 'suedo-atelier').first():
            db.add(
                Project(
                    name='Suedo Atelier',
                    slug='suedo-atelier',
                    category='Full-Stack Luxury E-Commerce',
                    description='Luxury e-commerce experience built with React, FastAPI, MySQL and payment integrations.',
                    technologies=['React 18', 'FastAPI', 'MySQL'],
                    github_url='https://github.com/Aayu126/jacket_store',
                    live_url='https://jacket-store-blue.vercel.app',
                    is_live=True,
                    is_featured=True,
                )
            )
        db.commit()
    finally:
        db.close()


_seed_admin_and_project()


def test_health():
    res = client.get('/health')
    assert res.status_code == 200
    assert res.json()['status'] == 'ok'


def test_contact_submission_success():
    res = client.post(
        '/api/v1/contact',
        json={
            'name': 'Test User',
            'email': 'test@example.com',
            'subject': 'Portfolio Inquiry',
            'message': 'Hello Ayush, I would like to discuss a full-stack role.',
        },
    )
    assert res.status_code == 201
    assert res.json()['success'] is True


def test_contact_invalid_email():
    res = client.post(
        '/api/v1/contact',
        json={
            'name': 'Test User',
            'email': 'not-an-email',
            'subject': 'Hello',
            'message': 'Valid message length here.',
        },
    )
    assert res.status_code == 422


def test_contact_empty_message():
    res = client.post(
        '/api/v1/contact',
        json={
            'name': 'Test User',
            'email': 'test@example.com',
            'subject': 'Hello',
            'message': '',
        },
    )
    assert res.status_code == 422


def test_projects_and_slug():
    res = client.get('/api/v1/projects')
    assert res.status_code == 200
    assert len(res.json()) >= 1

    res_slug = client.get('/api/v1/projects/suedo-atelier')
    assert res_slug.status_code == 200
    assert res_slug.json()['name'] == 'Suedo Atelier'

    res_missing = client.get('/api/v1/projects/non-existent-slug')
    assert res_missing.status_code == 404


def test_protected_admin_routes_require_auth():
    res = client.get('/api/v1/admin/messages')
    assert res.status_code == 401


def test_admin_login_and_protected_access():
    login = client.post('/api/v1/admin/login', json={'email': 'admin@example.com', 'password': 'StrongPass123!'})
    assert login.status_code == 200
    token = login.json()['access_token']

    messages = client.get('/api/v1/admin/messages', headers={'Authorization': f'Bearer {token}'})
    assert messages.status_code == 200
    assert len(messages.json()) >= 1
