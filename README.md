# Fit hit Gym (`फिट हिट जिम`) — Official Website

A full-stack Next.js website for **Fit hit Gym** (`Fit and hit gym`), a 4.9★ Google-rated unisex strength, cardio, and conditioning gym located at **Bank Dhani Road, Near Indian Overseas Bank, Saraswati Kunj II, Wazirabad, Sector 52, Gurugram, Haryana 122003**.

## Key Features

- **Training Programs & Floor Hardware (`/programs`, `GET /api/programs`)**: 14 strength, hypertrophy, fat-loss, cardio, beginner kickstart, and personal training tracks across 5 categories with live search, experience level filters, detail inspection modals, and a station-by-station equipment inventory.
- **Memberships & Custom Plan Configurator (`/memberships`, `POST /api/memberships`)**: Transparent neighborhood membership tiers (`Monthly`, `Quarterly`, `Half-Yearly`, `Annual`, `Duo/Couple`, and `1-Day Drop-In / Free Trial`) paired with an interactive plan builder, coaching add-on selector, strict Indian 10-digit mobile validation, server-verified totals (`FHG-MEM-XXXXXX`), and WhatsApp desk confirmation.
- **Persistent Gym Pass & Trial Bag (`POST /api/pass-requests`)**: LocalStorage-backed slide-over drawer letting walk-in visitors and new signups lock free trials, drop-ins, memberships, or PT packs online (`FHG-PAS-XXXXXX`) with zero admission fee and UPI/Cash reception settlement.
- **Floor Timings, Workout Splits & BMI / Macro Tools (`/schedule`)**: Live IST open/close status (`Open · Closes 11 PM`), daily crowd-flow guide (`Early Morning` through `Late Night Till 11 PM`), interactive 6-day / 4-day / 3-day workout split explorer, and real-time BMI, TDEE calorie, and protein estimator.
- **About & Verified Google Rating Breakdown (`/about`)**: Floor hygiene & etiquette checklist plus 4.9★ (56 Google reviews) breakdown and local community highlights.
- **Location, Landmarks & Free Trial Booking (`/contact`, `POST /api/trials`)**: Embedded Google Map (`28.4382831, 77.0875092`), Plus Code (`C3QQ+82`), nearby Bank Dhani Rd / Indian Overseas Bank landmarks, direct call/WhatsApp reception (`090157 99676`), and trial booking form (`FHG-TRL-XXXXXX`).
- **SEO & Security**: `ExerciseGym` JSON-LD structured schema, OpenGraph metadata, `sitemap.xml`, `robots.txt`, and HTTP security headers.

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript, Cache Components + Partial Prefetching)
- **Styling**: Tailwind CSS v4 + Google Fonts (`Barlow Condensed`, `Plus Jakarta Sans`, `Noto Sans Devanagari`)
- **Icons**: Lucide React
- **API Routes**: `/api/health`, `/api/programs`, `/api/memberships`, `/api/pass-requests`, `/api/trials`

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```
