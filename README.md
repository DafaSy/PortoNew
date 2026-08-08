# Dafa Syachrullah — Portfolio

A research-led professional portfolio with a private content studio. The public site presents research, planning, operations, data analysis, credentials, and digital capabilities. The Admin area manages projects, certifications, skills, and media without editing source files.

## Architecture

- React, Vite, and Tailwind CSS for the portfolio and Admin interface.
- Express for the local API and the Vercel Function handler.
- Supabase PostgreSQL for persistent portfolio content.
- Supabase Auth for the single authorized Admin account.
- Supabase Storage for uploaded project and certification covers.
- Google Drive image proxy support for shared Drive links.

## Local setup

Requirements: Node.js 20 or newer and a Supabase project.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill every value. Never expose `SUPABASE_SECRET_KEY` or the legacy service-role key with a `VITE_` prefix.

3. In Supabase SQL Editor, run:

   ```text
   supabase/migrations/20260808000000_portfolio.sql
   ```

4. Create the Admin user and seed all portfolio content:

   ```bash
   npm run supabase:seed
   ```

5. Start the API and frontend in separate terminals:

   ```bash
   npm run server
   npm run dev
   ```

The Vite development server proxies `/api` to `http://localhost:3001`.

## Environment variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `SUPABASE_URL` | Server | Supabase project URL |
| `SUPABASE_SECRET_KEY` | Server secret | Database, Auth Admin API, and Storage access |
| `SUPABASE_PUBLISHABLE_KEY` | Server | Password authentication |
| `SUPABASE_STORAGE_BUCKET` | Server | Media bucket; defaults to `portfolio-media` |
| `ADMIN_EMAIL` | Server | Only email authorized to use portfolio mutations |
| `ADMIN_PASSWORD` | Seed script only | Creates or updates the initial Admin user |
| `VITE_SUPABASE_URL` | Browser | Supabase Auth session client |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Browser | Public Supabase key; safe to expose |

`ADMIN_PASSWORD` is not used by the running API after the Admin user has been seeded. It can be omitted from Vercel if you do not plan to execute the seed script there.

## Vercel deployment

1. Push the repository to GitHub.
2. Import the repository in Vercel and select the Vite framework preset.
3. Add all required environment variables for Production and Preview.
4. Deploy. Vercel builds `dist` and maps `api/[...path].js` to the Express API Function.
5. Open `/api/health` and confirm that `configured` is `true`.
6. Open `/admin` and sign in using the Supabase Admin account.

The SQLite database and local upload folder are intentionally ignored. Production content is stored in Supabase and therefore survives Vercel redeployments.

## Commands

```bash
npm run dev             # Vite frontend
npm run server          # Local Express/Supabase API
npm run supabase:seed   # Seed content and Admin account
npm run lint            # ESLint validation
npm run build           # Production build
```

## Security notes

- Public users receive read-only portfolio data.
- Row Level Security is enabled on all content tables.
- Browser clients cannot insert, update, or delete rows directly.
- Mutations and uploads require a valid Supabase access token matching `ADMIN_EMAIL`.
- The secret key must only exist in local server or Vercel server environment variables. Legacy `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_ANON_KEY`, and `VITE_SUPABASE_ANON_KEY` names are also supported.
