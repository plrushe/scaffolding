# TeachRoute

TeachRoute is an all-in-one recruitment platform scaffold for international teachers, recruiters, agencies and schools. This repository currently contains the initial Next.js App Router foundation, route structure, mock data, reusable portal layouts and Supabase integration placeholders.

## Technology stack

- Next.js 16 App Router
- TypeScript with strict configuration
- React
- Supabase JavaScript/SSR clients
- Responsive CSS without a component framework
- TeachRoute SVG logo and icon assets under `public/brand`

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000 after the dev server starts.

## Environment variables

Create `.env.local` from `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Supabase credentials are optional for this scaffold. Missing values do not block rendering because the app uses mock data.

## Current implementation status

- Public homepage, job board, job details, about and contact pages exist.
- Candidate, recruiter, agency and school portals exist with role-specific navigation.
- Authentication pages are placeholder forms only.
- Database reads/writes, file uploads, permissions and production authentication are not implemented.
- Mock jobs, candidates, applications, schools, recruiters and dashboard statistics are stored under `src/data`.

## Routes

### Public

- `/`
- `/jobs`
- `/jobs/[id]`
- `/about`
- `/contact`

### Authentication

- `/auth/candidate/sign-in`, `/auth/candidate/register`
- `/auth/recruiter/sign-in`, `/auth/recruiter/register`
- `/auth/agency/sign-in`, `/auth/agency/register`
- `/auth/school/sign-in`, `/auth/school/register`

### Portals

- Candidate: `/candidate/dashboard`, `/candidate/profile`, `/candidate/applications`, `/candidate/saved-jobs`, `/candidate/documents`, `/candidate/settings`
- Recruiter: `/recruiter/dashboard`, `/recruiter/jobs`, `/recruiter/jobs/new`, `/recruiter/applications`, `/recruiter/candidates`, `/recruiter/profile`, `/recruiter/settings`
- Agency: `/agency/dashboard`, `/agency/recruiters`, `/agency/jobs`, `/agency/applications`, `/agency/analytics`, `/agency/profile`, `/agency/settings`
- School: `/school/dashboard`, `/school/jobs`, `/school/jobs/new`, `/school/applications`, `/school/candidates`, `/school/profile`, `/school/settings`

## Suggested future tasks

1. Implement Supabase authentication and role-aware onboarding.
2. Add database schema, migrations and row-level security.
3. Replace mock data with typed Supabase queries.
4. Add file storage for candidate CVs and documents.
5. Implement applications, candidate pipelines and recruiter workflows.
6. Add analytics, notifications, messaging and production permissions.
