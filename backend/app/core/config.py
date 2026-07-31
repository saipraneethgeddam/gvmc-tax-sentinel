"""Application configuration loaded from environment variables."""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    APP_NAME: str = "GVMC Property Tax Default Early Intervention API"
    APP_VERSION: str = "2.4.0"
    API_PREFIX: str = "/api/v1"
    DEBUG: bool = False

    # PostgreSQL
    DATABASE_URL: str = "postgresql+asyncpg://gvmc:gvmc@localhost:5432/gvmc_tax"
    DB_POOL_SIZE: int = 20
    DB_MAX_OVERFLOW: int = 30
    DB_POOL_TIMEOUT: int = 30
    DB_POOL_RECYCLE: int = 1800
    DB_ECHO: bool = False

    # CORS
    CORS_ORIGINS: str = "http://localhost:8080,http://localhost:5173"

    # ML
    MODEL_PATH: str = "app/ml/model.pkl"

    # Risk thresholds
    CRITICAL_THRESHOLD: float = 0.90
    HIGH_THRESHOLD: float = 0.70
    MEDIUM_THRESHOLD: float = 0.40

    # SMS (placeholder gateway)
    SMS_SENDER_ID: str = "GVMCRV"
    SMS_ENABLED: bool = False

    LOG_LEVEL: str = "INFO"

    @property
    def cors_origins_list(self) -> list[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
