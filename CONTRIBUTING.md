# Contributing to Void UI

Thank you for your interest in contributing to **Void UI**!

## Prerequisites

- **Node.js** 20 or newer
- **pnpm** (the repository uses `pnpm` as its package manager)
- **PostgreSQL** database (local or hosted)

## Local Setup

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/<your-username>/Void-UI.git
   cd Void-UI
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Copy `.env.example` to `.env` and fill in your credentials:
   ```bash
   cp .env.example .env
   ```

4. Run Prisma migrations and start the development server:
   ```bash
   npx prisma migrate dev
   pnpm dev
   ```

## Checks Before Opening a PR

A Husky pre-commit hook runs `pnpm lint` automatically on commit. Before opening a pull request, please make sure both of these pass:

```bash
pnpm lint
pnpm typecheck
```

## Pull Request Guidelines

- Keep changes focused and scoped to the issue or feature.
- Use clear, descriptive commit messages (e.g., `feat: ...`, `fix: ...`, `docs: ...`).
- Never commit `.env` files, API keys, or secrets.
- Fill out the pull request template when submitting your PR.
