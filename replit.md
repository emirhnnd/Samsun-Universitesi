# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Primary artifact is a modern Turkish university faculty homepage for Samsun University Faculty of Engineering (Mühendislik Fakültesi).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5 (api-server artifact)
- **Frontend**: React + Vite + TailwindCSS (faculty-website artifact)
- **Routing**: wouter v3
- **Animations**: framer-motion
- **Icons**: lucide-react, react-icons
- **Fonts**: Outfit, Plus Jakarta Sans (Google Fonts)

## Artifacts

- `artifacts/faculty-website` — Main faculty homepage (served at `/`). Static, no backend.
- `artifacts/api-server` — Express API server (served at `/api`)

## Faculty Website Pages

- `/` — Ana Sayfa (Homepage with hero, announcements, news)
- `/fakultemiz` — Fakültemiz (About: Genel Bilgi, Misyon-Vizyon, Yönetim tabs)
- `/bolumler` — Bölümler (Software Engineering department only)
- `/personel` — Personel (Academic + Administrative staff tabs)
- `/ogrenci` — Öğrenci (Academic calendar, internship, course schedule)
- `/duyurular` — Duyurular (Announcements grid)
- `/haberler` — Haberler (News grid)
- `/iletisim` — İletişim (Contact page)

## Color Palette

- Primary (Turquoise): `190 100% 42%`
- Secondary (Deep Purple): `273 67% 39%`
- Accent (Warm Orange): `25 95% 53%`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/faculty-website run dev` — run faculty website locally
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
