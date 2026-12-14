# EDUCAIA

**Inteligencia para la educación** · Plataforma educativa abierta con IA, memoria pedagógica y gestión académica.

> EDUCAIA está en desarrollo activo. Esta primera entrega establece la arquitectura y una experiencia inicial navegable. Las funciones de IA, autenticación y gestión académica se habilitarán por etapas; la interfaz no presenta datos de demostración como información real.

## Inicio rápido

Requisitos: Docker Compose y Git.

```powershell
Copy-Item .env.example .env
docker compose up --build
```

Interfaz: <http://localhost:3000> · API: <http://localhost:8000/docs> · Salud: <http://localhost:8000/health>

## Estructura

- `apps/web`: Next.js, TypeScript y Tailwind.
- `apps/api`: FastAPI, SQLAlchemy y Alembic.
- `docs`: arquitectura y plan de entregas.

Consulta [la arquitectura](docs/ARCHITECTURE.md) y la [guía de contribución](CONTRIBUTING.md). Las variables de proveedores de IA se reservan para la futura integración de EducaChat; esta versión todavía no realiza solicitudes a proveedores. Nunca incluyas datos personales reales, en especial de menores.

## Licencia

Apache 2.0. Ver [LICENSE](LICENSE).
