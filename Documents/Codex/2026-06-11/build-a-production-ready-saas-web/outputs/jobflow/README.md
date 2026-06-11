# JobFlow

JobFlow is an AI-powered multi-platform job aggregator for job seekers, recruiters, and admins. It combines unified job search, application tracking, AI job matching, resume optimization, cover letter generation, interview preparation, recruiter workflows, and subscription-aware AI usage.

## Stack

- Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn-style components, Clerk auth
- Backend: Node.js, Express 5, PostgreSQL, Prisma ORM
- AI: OpenAI for structured matching/resume/interview analysis, Gemini for cover letter generation
- Deployment: Vercel for `apps/web`, Railway or Supabase/Postgres plus Railway for `apps/api`

## Monorepo

```text
apps/
  web/      Next.js dashboard application
  api/      Express API and provider integrations
packages/
  database/ Prisma schema, client, seed
  shared/   Zod schemas and shared TypeScript contracts
```

## Core Features Included

- Clerk authentication with Google and LinkedIn OAuth configured in Clerk
- Protected dashboard routes and role-aware backend guards
- Unified job model for LinkedIn, Indeed, Naukri, Foundit, Freshersworld, Wellfound, Glassdoor, Hirist, Remote.co, We Work Remotely, Greenhouse, Lever, Ashby, Workday, and company career pages
- Search filters for location, remote/hybrid, salary, experience, skills, job type, company, and posted date
- AI job matching, ATS scoring, resume optimization, cover letters, interview preparation, career path and skill-gap contracts
- Application tracker with saved, applied, screening, interview, final round, offer, and rejected stages
- Recruiter portal for posting jobs, searching candidates, matching candidates, and applicant tracking
- Admin dashboard for users, subscriptions, analytics, revenue, monitoring, and audit logs
- Free and Premium plan model with AI request metering
- Docker, CI, Vercel, and Railway configuration

## Local Setup

1. Install dependencies.

```bash
npm install
```

2. Create environment variables.

```bash
cp .env.example .env
```

3. Start Postgres.

```bash
docker compose up -d postgres
```

4. Generate Prisma client and apply migrations.

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

5. Run the app.

```bash
npm run dev
```

The web app runs on `http://localhost:3000`; the API runs on `http://localhost:4000`.

## Authentication

JobFlow uses Clerk. Configure these in the Clerk dashboard:

- Email/password
- Email verification
- Forgot password
- Google OAuth
- LinkedIn OAuth

Set:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_JWT_ISSUER=
```

The API validates Clerk JWTs using the issuer JWKS endpoint. In non-production, `Authorization: Bearer dev-token` can be used for backend smoke tests.

## AI Providers

Set either or both providers:

```env
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
GEMINI_API_KEY=
GEMINI_MODEL=gemini-1.5-flash
```

If keys are not configured, the API returns deterministic fallback results so local UI development still works.

## API Routes

- `GET /health`
- `GET /api/jobs`
- `GET /api/jobs/:id`
- `GET /api/jobs/sources`
- `POST /api/jobs/ingest`
- `GET /api/profile/me`
- `PUT /api/profile/me`
- `GET /api/resumes`
- `POST /api/resumes`
- `GET /api/applications`
- `POST /api/applications`
- `PATCH /api/applications/:id/stage`
- `POST /api/ai/match`
- `POST /api/ai/resume/optimize`
- `POST /api/ai/cover-letter`
- `POST /api/ai/interview-prep`
- `GET /api/notifications`
- `PATCH /api/notifications/:id/read`
- `GET /api/billing/subscription`
- `POST /api/billing/checkout`
- `GET /api/recruiter/jobs`
- `POST /api/recruiter/jobs`
- `GET /api/recruiter/candidates`
- `GET /api/admin/metrics`
- `GET /api/admin/users`

## Database

The Prisma schema includes:

- Users, Profiles, Skills, Experience, Education, PortfolioLinks
- Resumes, Jobs, Companies, Recruiters
- Applications, Notes, Reminders, Documents
- Subscriptions, AIUsage, Notifications, InterviewSessions, AuditLogs

The schema is indexed for common 1M-user paths: user-role lookups, job search filters, application stages, follow-up reminders, subscriptions, AI usage metering, notifications, and audit history.

## Scaling Notes

- Put job ingestion behind a queue such as BullMQ, SQS, or Cloud Tasks.
- Store resumes and generated documents in S3, R2, or Supabase Storage; keep only signed URLs in Postgres.
- Add OpenSearch, Meilisearch, or Postgres full-text/pgvector for semantic job search at scale.
- Cache anonymous/source metadata with Redis and use CDN caching for static web assets.
- Use read replicas for analytics-heavy admin queries.
- Enforce provider-specific rate limits for job board ingestion and AI calls.
- Keep API services stateless behind a load balancer.

## Deployment

### Vercel

Deploy `apps/web` with the root build command from `vercel.json`. Add all `NEXT_PUBLIC_*` and Clerk variables in Vercel.

### Railway

Deploy the API with `railway.json` or `Dockerfile.api`. Provision a Railway Postgres database and set `DATABASE_URL`.

### Docker

Run the full stack locally:

```bash
docker compose up --build
```

## Security

- JWT auth on protected API routes
- Role guards for recruiter and admin APIs
- Helmet, CORS allowlist, body-size limits, and rate limiting
- Zod validation on request payloads
- No secrets committed; use `.env`
- AI usage is metered per user for subscription enforcement
- Audit log model included for privileged actions
