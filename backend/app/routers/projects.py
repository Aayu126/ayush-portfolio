from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.project import Project
from app.schemas.project import ProjectResponse

router = APIRouter(prefix='/api/v1/projects', tags=['Projects'])


@router.get('', response_model=list[ProjectResponse])
def list_projects(db: Session = Depends(get_db)):
    return db.query(Project).order_by(Project.is_featured.desc(), Project.id.asc()).all()


@router.get('/featured', response_model=list[ProjectResponse])
def list_featured_projects(db: Session = Depends(get_db)):
    return db.query(Project).filter(Project.is_featured.is_(True)).order_by(Project.id.asc()).all()


@router.get('/{slug}', response_model=ProjectResponse)
def get_project_by_slug(slug: str, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.slug == slug).first()
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Project not found')
    return project
