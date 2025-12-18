# Fitmax Gym - Next.js Frontend + Laravel API Backend

## Project Overview
This workspace contains:
- **Next.js 15 Frontend**: TypeScript-based fitness gym website with Tailwind CSS and shadcn/ui
- **Laravel 11 API Backend**: RESTful API providing data for programs, trainers, blog posts, and media

## Architecture
- Frontend: Next.js App Router at root level (to be created)
- Backend: Laravel API in `d:\Projects\mrxbox`
- Authentication: Laravel Sanctum with token-based auth
- Styling: Tailwind CSS + shadcn/ui for Next.js, existing Fitmax template styles

## Current Status
- ✅ Laravel backend with Inertia.js (to be converted to API)
- ⏳ Next.js frontend (in progress)

## Development Guidelines
- Use TypeScript strict mode
- Follow Next.js 15 App Router conventions
- Use server components where possible
- Client components only when needed (forms, interactivity)
- API calls use fetch with proper error handling
- Authentication tokens stored in httpOnly cookies
