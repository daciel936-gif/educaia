# Contributing to EDUCAIA

Thanks for helping build open education tools. For substantial changes, open an issue first so the scope and educational context can be discussed.

## Development

1. Fork the repository and create a focused branch.
2. Copy `.env.example` to `.env`; use only local credentials and synthetic data.
3. Run `docker compose up --build` for the full stack.
4. Run API checks with `cd apps/api && python -m pytest` and web checks with `npm run lint --workspace @educaia/web`.
5. Add or update documentation and tests for behavior you change.

## Principles

- Never submit real student information, credentials, or private institutional data.
- Keep institution and student boundaries explicit in data models and authorization.
- Do not describe a feature as complete unless it is implemented and verified.
- Keep the provider integration replaceable and preserve user control over pedagogical memory.
- Write user facing copy in Spanish and English when changing shared product flows.

By submitting a contribution, you agree that it is offered under the repository's Apache-2.0 license.
