# Project

## Architecture

```
CDN (CloudFront)
  └── Next.js (Vercel / ECS)  — SSR + ISR
        ├── NestJS API (ECS Fargate)
        │     ├── PostgreSQL (RDS)
        │     └── Redis (ElastiCache)
        └── Meilisearch

AWS S3 + Cloudinary  — image storage & optimization
```

## Monorepo Structure

```
.
├── frontend/   # Next.js app (SSR + ISR)
├── backend/    # NestJS REST API
├── infra/      # Docker Compose & AWS configs
└── docker-compose.yml
```

## Getting Started

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- pnpm

### Local Development

```bash
# Install all dependencies
pnpm install

# Start all services (DB, Redis, Meilisearch)
docker compose up -d

# Run frontend dev server
pnpm --filter frontend dev

# Run backend dev server
pnpm --filter backend start:dev
```

### Environment Variables

Copy the example files and fill in your values:

```bash
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```
