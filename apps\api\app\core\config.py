from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "EDUCAIA API"
    environment: str = "development"
    database_url: str = "postgresql+psycopg://educaia:educaia@localhost:5432/educaia"
    cors_origins: str = "http://localhost:3000"
    ai_base_url: str | None = None
    ai_api_key: str | None = None
    ai_model: str | None = None

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def allowed_origins(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
