from pydantic_settings import BaseSettings
from typing import Optional
import secrets
from pydantic import field_validator
from pathlib import Path


# Get the backend directory path
BACKEND_DIR = Path(__file__).parent.parent.parent


class Settings(BaseSettings):
    PROJECT_NAME: str = "AgriLink AI"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"

    # Database - Use SQLite for development, PostgreSQL for production
    DATABASE_URL: str = f"sqlite+aiosqlite:///{BACKEND_DIR}/agrilink.db"
    
    # Security
    SECRET_KEY: str = secrets.token_urlsafe(32)
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    # CORS
    BACKEND_CORS_ORIGINS: list[str] = ["http://localhost:5173", "http://localhost:3000"]
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # Email (optional)
    SMTP_HOST: Optional[str] = None
    SMTP_PORT: Optional[int] = None
    SMTP_USER: Optional[str] = None
    SMTP_PASSWORD: Optional[str] = None
    EMAILS_FROM_EMAIL: Optional[str] = None

    @field_validator("SMTP_PORT", mode="before")
    @classmethod
    def validate_smtp_port(cls, v):
        if v == "" or v is None:
            return None
        return int(v)

    class Config:
        env_file = ".env"
        case_sensitive = True
        extra = "ignore"


settings = Settings()