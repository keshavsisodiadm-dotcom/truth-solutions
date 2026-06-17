# TRUTH SOLUTIONS PRIVATE LIMITED Website

Premium corporate website for TRUTH SOLUTIONS PRIVATE LIMITED, built with Next.js, React, Tailwind CSS, Framer Motion, API routes, Prisma schema, SEO metadata, sitemap, and responsive forms.

## Run locally

```bash
n
```

Open `http://localhost:3000`.

## Database and email

Copy `.env.example` to `.env.local` and set `DATABASE_URL` for PostgreSQL. Then run:

```bash
npm run prisma:generate
npm run prisma:migrate
```

If `DATABASE_URL` is not set, consultation and career submissions are saved locally to `.local-data/*.jsonl` during development.

SMTP settings are optional. When configured, the consultation API sends a client confirmation email and a company notification email.
