# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Watch Corner luxury watch e-commerce site.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── watch-corner/       # Watch Corner frontend (React + Vite)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml     # pnpm workspace
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Watch Corner App

A luxury watch e-commerce site at `/` with:

- **Theme**: Deep black (#080808) + gold (#d4af37) luxury palette
- **Fonts**: Playfair Display + Cormorant Garamond + Bebas Neue
- **3D animations**: Mouse-tracking 3D tilt on product cards, particle canvas in hero, orbit rings, gold shimmer text
- **Products**: 3 watches (Noir Sovereign 4200 DZD, Desert Chronicle 3600 DZD, Iron Meridian 5100 DZD)
- **Order flow**: Modal → form validation → Instagram DM with pre-filled order
- **Instagram**: Replace `watchcorner` in `src/components/OrderModal.tsx` with your handle

### Key files

- `artifacts/watch-corner/src/pages/Home.tsx` — main page, hero, product cards
- `artifacts/watch-corner/src/components/OrderModal.tsx` — order modal + Instagram DM
- `artifacts/watch-corner/src/components/HeroCanvas.tsx` — particle canvas animation
- `artifacts/watch-corner/src/index.css` — full gold/black theme + 3D CSS animations
- `artifacts/watch-corner/public/images/` — AI-generated watch photos

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/watch-corner` (`@workspace/watch-corner`)

React + Vite frontend at preview path `/`.

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/`.

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec and Orval config.
