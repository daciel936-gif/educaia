# EDUCAIA architecture

## Current foundation

The repository is a small monorepo with a Next.js App Router frontend (`apps/web`), a FastAPI service (`apps/api`), and PostgreSQL. Docker Compose runs the three services for local development. The API is separated from the UI and owns future persistence, authorization, and provider calls. The first API endpoint is `/health`; no authenticated product data is accepted yet.

The UI currently provides a bilingual, responsive workspace shell. Modules that are not implemented are visibly marked as upcoming and do not claim to persist or generate content. AI environment variables are placeholders only; this release does not call a model provider. In a later chat phase, model access must remain behind the API, with provider adapters and bounded timeouts/rate limits; browser code must never receive provider secrets.

## Proposed domain boundaries

- **Identity and tenancy:** users, memberships, roles, institution boundaries.
- **EducaChat:** conversations and messages owned by a user/tenant; files isolated and scanned.
- **TeacherMemory:** explicitly consented, structured records scoped by institution, group, subject, and academic period. Retrieval must apply the same authorization filters as writes.
- **EducaSchool:** institution-specific calendars, curricula, groups, enrollments, plans, assessments, and reports. Country-specific curriculum and grading conventions are configuration, not global assumptions.
- **PequeMentes:** age-appropriate content and teacher supervised activities; no open-ended minor-to-AI chat by default.

## Data and migration strategy

PostgreSQL is the system of record. SQLAlchemy 2 and Alembic are selected for typed relational models and explicit schema migrations. Start with relational search and add PostgreSQL full-text/`pgvector` only when a validated retrieval use case needs it. Every tenant owned table should have explicit institution ownership and indexes on the authorization filters; migrations and access policies must be reviewed before introducing student-level records.

## Security gates before real users

The current shell is not a production ready application. Before handling real accounts or educational data, implement authentication, tenant membership checks on every endpoint, role-based authorization, CSRF/session strategy, rate limits, audit events, secure file handling, retention/deletion flows, privacy notices and age-appropriate consent. Add threat modeling and independent security review. Do not expose the API publicly with real data before those controls exist.

## Delivery plan

- [x] 1. Architecture, repository structure, local configuration, and initial design shell.
- [ ] 2. Authentication, users, roles, institution tenancy, and dashboard data.
- [ ] 3. EducaChat persistence, provider adapters, streaming, document handling, and usage limits.
- [ ] 4. TeacherMemory consent, structured records, scoped retrieval, correction and deletion.
- [ ] 5. EducaSchool curriculum, groups, plans, assessments and reports.
- [ ] 6. PequeMentes age-appropriate resources with educator supervision.
- [ ] 7. Localization, jurisdictional settings, privacy and security controls.
- [ ] 8. Integration and end-to-end coverage, deployment guidance, observability.
- [ ] 9. Community release process and stable compatibility policy.

## Decisions

- **Next.js + TypeScript:** server rendered product UI with typed reusable components.
- **FastAPI:** Python API supports modular validation and future AI adapters.
- **PostgreSQL:** relational tenant and academic data benefits from constraints and transactions.
- **Docker Compose:** repeatable local setup without requiring cloud services.
- **No vector database initially:** avoid an additional service until memory retrieval has a defined, tested need.
