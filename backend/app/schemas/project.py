from datetime import datetime
from pydantic import BaseModel, Field


class ProjectBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    slug: str = Field(..., min_length=2, max_length=120, pattern=r'^[a-z0-9-]+$')
    category: str = Field(..., min_length=2, max_length=100)
    description: str = Field(..., min_length=10)
    problem: str = ''
    contribution: str = ''
    technologies: list[str] = Field(default_factory=list)
    features: list[str] = Field(default_factory=list)
    screenshot_url: str | None = None
    github_url: str = Field(..., min_length=5, max_length=500)
    live_url: str | None = None
    is_live: bool = False
    is_featured: bool = False


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=120)
    category: str | None = Field(default=None, min_length=2, max_length=100)
    description: str | None = Field(default=None, min_length=10)
    problem: str | None = None
    contribution: str | None = None
    technologies: list[str] | None = None
    features: list[str] | None = None
    screenshot_url: str | None = None
    github_url: str | None = None
    live_url: str | None = None
    is_live: bool | None = None
    is_featured: bool | None = None


class ProjectResponse(ProjectBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {'from_attributes': True}
