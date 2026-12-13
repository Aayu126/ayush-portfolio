from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', extra='ignore')

    APP_NAME: str = 'Ayush Portfolio API'
    ENVIRONMENT: str = 'development'
    DEBUG: bool = True

    DATABASE_URL: str = 'sqlite:///./portfolio.db'

    JWT_SECRET_KEY: str = 'dev-secret-key-change-in-production-32chars'
    JWT_ALGORITHM: str = 'HS256'
    JWT_EXPIRE_MINUTES: int = 60

    CORS_ORIGINS: str = 'http://localhost:5173,http://127.0.0.1:5173'

    RESEND_API_KEY: str = ''
    CONTACT_RECIPIENT_EMAIL: str = 'ayushchavan1980@gmail.com'

    GITHUB_USERNAME: str = 'Aayu126'
    GITHUB_CACHE_TTL_SECONDS: int = 600

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.CORS_ORIGINS.split(',') if origin.strip()]

    def validate_production_secrets(self) -> None:
        if self.ENVIRONMENT == 'production' and (
            self.JWT_SECRET_KEY.startswith('dev-secret-key') or len(self.JWT_SECRET_KEY) < 32
        ):
            raise RuntimeError('JWT_SECRET_KEY must be set to a strong >=32-char secret in production.')


@lru_cache
def get_settings() -> Settings:
    return Settings()
