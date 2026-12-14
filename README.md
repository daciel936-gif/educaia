# EDUCAIA

**Intelligence for Education** · Open source education platform with AI, teaching memory, and academic management.

> EDUCAIA is under active development. This first release establishes the architecture and an initial navigable workspace. AI, authentication, and academic management features will be delivered in stages; the interface does not present sample data as real information.

## Quick start

Requirements: Docker Compose and Git.

```bash
cp .env.example .env
docker compose up --build
```

Web: <http://localhost:3000> · API: <http://localhost:8000/docs> · Health: <http://localhost:8000/health>

On Windows PowerShell, use `Copy-Item .env.example .env`.

## Structure

```text
apps/web/          Next.js, TypeScript, and Tailwind
apps/api/          FastAPI, SQLAlchemy, and Alembic
docs/              Architecture and delivery plan
.github/           CI and contribution templates
```

## Local development

See [the architecture](docs/ARCHITECTURE.md) to run the web and API separately. The API requires PostgreSQL and the variables in `.env.example`. AI provider variables are reserved for the upcoming EducaChat integration; this release does not call an AI provider. Never store real keys in the repository.

## Languages and education settings

The app starts in Spanish and includes a Spanish/English selector. Country, curriculum, academic periods, and grading scales will be configured per institution; no single national curriculum is assumed.

## Community

Read [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [SECURITY.md](SECURITY.md). Use the issue templates for proposals. Do not publish personal information, especially about minors.

## License

Apache License 2.0. See [LICENSE](LICENSE).
