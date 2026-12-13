from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import create_access_token, get_current_admin, verify_password
from app.middleware.rate_limit import rate_limit
from app.models.admin import AdminUser
from app.models.contact import ContactMessage
from app.models.project import Project
from app.schemas.auth import AdminLoginRequest, TokenResponse
from app.schemas.contact import ContactResponse
from app.schemas.project import ProjectCreate, ProjectResponse, ProjectUpdate

router = APIRouter(prefix='/api/v1/admin', tags=['Admin'])


@router.post('/login', response_model=TokenResponse, dependencies=[Depends(rate_limit(max_requests=5, window_seconds=60))])
def admin_login(payload: AdminLoginRequest, db: Session = Depends(get_db)):
    admin = db.query(AdminUser).filter(AdminUser.email == payload.email, AdminUser.is_active.is_(True)).first()
    if not admin or not verify_password(payload.password, admin.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid email or password')
    token = create_access_token(subject=admin.email)
    return TokenResponse(access_token=token)


@router.get('/messages', response_model=list[ContactResponse], dependencies=[Depends(get_current_admin)])
def list_messages(db: Session = Depends(get_db)):
    return db.query(ContactMessage).order_by(ContactMessage.created_at.desc()).all()


@router.patch('/messages/{message_id}/read', response_model=ContactResponse, dependencies=[Depends(get_current_admin)])
def mark_message_read(message_id: int, db: Session = Depends(get_db)):
    msg = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not msg:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Message not found')
    msg.is_read = True
    db.commit()
    db.refresh(msg)
    return msg


@router.delete('/messages/{message_id}', status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(get_current_admin)])
def delete_message(message_id: int, db: Session = Depends(get_db)):
    msg = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not msg:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Message not found')
    db.delete(msg)
    db.commit()


@router.post('/projects', response_model=ProjectResponse, status_code=status.HTTP_201_CREATED, dependencies=[Depends(get_current_admin)])
def create_project(payload: ProjectCreate, db: Session = Depends(get_db)):
    if db.query(Project).filter(Project.slug == payload.slug).first():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail='Project slug already exists')
    project = Project(**payload.model_dump())
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.patch('/projects/{project_id}', response_model=ProjectResponse, dependencies=[Depends(get_current_admin)])
def update_project(project_id: int, payload: ProjectUpdate, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Project not found')
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


@router.delete('/projects/{project_id}', status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(get_current_admin)])
def delete_project(project_id: int, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Project not found')
    db.delete(project)
    db.commit()
