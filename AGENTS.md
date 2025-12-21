# Repository Guidelines

## Project Structure & Module Organization
- `app/` Expo Router routes. Grouped segments live in parentheses (e.g., `app/(auth)`), with `_layout.tsx` for layouts.
- `components/` shared UI, with feature subfolders like `components/auth/` and generic UI in `components/ui/`.
- `constants/`, `context/`, `hooks/`, `lib/` for themes/constants, React context, custom hooks, and integrations (e.g., `lib/supabase.ts`).
- `assets/` for images and static files; `scripts/` for maintenance and tooling.

## Build, Test, and Development Commands
- `npm start` or `npx expo start`: start the Metro/Expo dev server.
- `npm run ios` / `npm run android` / `npm run web`: launch the app on each platform.
- `npm run lint`: run ESLint with the Expo config.

## Coding Style & Naming Conventions
- TypeScript-first (`.ts`/`.tsx`), React Native components in `.tsx`.
- Use the existing 2-space indentation and formatting; rely on ESLint for consistency.
- Kebab-case file names (`auth-button.tsx`, `forgot-password.tsx`); route groups in `(group)` folders.
- Import from the repo root with `@/` (configured in `tsconfig.json`).

## Language
- User interaction: respond in the language the user uses.
- UI copy: Spanish.
- Code (identifiers) and comments: English.

## Code Quality Standards (Clean Code / SOLID / DRY)
- When asked to analyze/review an existing implementation, evaluate it against **Clean Code**, **SOLID**, and **DRY** and provide concrete, actionable suggestions if the code doesn’t meet these practices.
- Keep feedback specific: call out responsibilities (SRP), coupling/dependencies (DIP), duplication, naming/readability, and propose focused refactors (avoid “rewrite everything” recommendations).
- When proposing a plan for a new feature, explicitly account for Clean Code/SOLID/DRY (clear module boundaries, separation of concerns, reuse existing components/hooks/utilities, and avoid copy/paste implementations).

## Backend & Database (Supabase)
- The backend is **Supabase only**.
- The project starts with **no tables**, so any feature that needs persistence must include a **Supabase migration plan** (schema + constraints + indexes).
- When planning features that touch data, include as needed:
  - Tables/columns/types and relationships (FKs).
  - Row Level Security (RLS) policies and `auth.uid()` ownership rules.
  - Views/functions/triggers (only if justified; keep it simple).
  - Migration/roll-forward considerations (how to evolve the schema safely).
- Avoid making schema changes “manually” without a migration; keep the schema reproducible from migrations in the repo.

## State Management (TanStack Query)
- Use **TanStack Query** (`@tanstack/react-query`) as the standard solution for **server state** (fetching, caching, invalidation, background refresh) in this app.
- Prefer `useQuery`/`useMutation` in `hooks/` + data access functions in `lib/` over storing remote data in React Context or other global stores.
- Keep **client/UI state** local (`useState`/`useReducer`) unless it must be shared widely.
- When planning features, explicitly include:
  - `queryKey` conventions per module and what gets invalidated after mutations.
  - Clearing query cache on auth changes (logout / user switch) to avoid leaking data between users.

## Testing Guidelines
- No test framework or coverage target is configured yet.
- When adding tests, prefer `*.test.tsx` or `__tests__/` and add an npm script (e.g., `npm test`) so contributors can run them consistently.

## Commit & Pull Request Guidelines
- No commit history exists yet, so there is no established convention.
- Suggested commit format: short imperative subject with optional scope, e.g., `auth: add login validation`.
- PRs should include a brief summary, testing notes (commands run), and screenshots/screen recordings for UI changes. Link related issues when applicable.

## Security & Configuration Tips
- Never commit `.env`. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
- Treat Supabase keys as sensitive and avoid logging them.
