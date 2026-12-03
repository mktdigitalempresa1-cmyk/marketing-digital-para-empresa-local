# Project rules

- Use Bun and the text `bun.lock` as the authoritative dependency lockfile; resolve transitive security fixes through compatible parent updates, not package overrides, to keep installs reproducible.
- Lead management is authorized by database RLS using protected public.user_roles and public.has_role; public intake remains insert-only, and administrator roles must be assigned through trusted privileged operations, never signup metadata or browser storage.
- Development builds use the project-owned CLI wrapper to select the canonical root Vite configuration even when Cloud appends a generated preview config; this preserves TanStack Start and prevents fallback to a nonexistent HTML entry point. Production builds remain unchanged.
- Keep the Vite major version within the range required by the installed @tanstack/react-start peer dependency; a mismatch silently drops the TanStack Start plugin and the build fails looking for index.html.
- Return sign-in and email confirmation to the public `/auth` page, then navigate to the leads panel after the session is available; full-page OAuth otherwise loses the intended destination.
- Reuse the capture form in city, city-service and article templates, key it by page path to reset local defaults, and confirm storage before showing submission success.