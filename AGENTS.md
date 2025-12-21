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
