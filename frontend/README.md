# Fitmax Gym - Next.js Frontend

Modern fitness website built with Next.js 15, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Axios** for API calls
- **js-cookie** for cookie management

## Project Structure

```
mrxbox-frontend/
 app/                    # Next.js App Router pages
    layout.tsx         # Root layout
    page.tsx           # Home page
 components/            # React components
    ui/               # shadcn/ui components
 lib/                   # Utilities and services
    api.ts            # Axios client with interceptors
    auth.ts           # Authentication functions
    utils.ts          # Utility functions
    services/         # API service modules
        programs.ts   # Programs API
        trainers.ts   # Trainers API
        posts.ts      # Blog posts API
        contact.ts    # Contact form API
 public/               # Static assets

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=Fitmax Gym
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
npm start
```

## API Integration

The app connects to a Laravel API backend. All API calls go through the configured `api` client in `lib/api.ts` which includes:

- Automatic token injection from cookies
- CSRF token handling for Laravel Sanctum
- Global error handling
- Redirect to login on 401 errors

## Authentication Flow

1. User logs in via `/login`
2. Token stored in httpOnly cookie
3. Token automatically attached to all API requests
4. On 401 error, user redirected to login

## Available API Services

- `lib/services/programs.ts` - Fetch gym programs
- `lib/services/trainers.ts` - Fetch trainers
- `lib/services/posts.ts` - Fetch blog posts
- `lib/services/contact.ts` - Submit contact form

## Next Steps

- [ ] Create page layouts and routes
- [ ] Copy Fitmax template styles
- [ ] Build program listing and detail pages
- [ ] Build trainer listing and detail pages
- [ ] Build blog listing and single post pages
- [ ] Add authentication pages (login, register)
- [ ] Add contact form page
