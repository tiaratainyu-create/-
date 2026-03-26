# CloudFront Cache Policies

## Static Assets (`/_next/static/*`, `/images/*`)
- **TTL**: 1 year (`max-age=31536000, immutable`)
- **Cache key**: URI only

## ISR Pages
- **TTL**: Match `Cache-Control` header from Next.js (`s-maxage`)
- **Cache key**: URI + `Accept-Encoding`
- **Origin shield**: enabled (reduce origin hits)

## API (`/api/*`)
- **TTL**: 0 (no cache) — pass-through to NestJS
- **Forward headers**: `Authorization`, `Content-Type`
- **Forward cookies**: none

## Image Optimization (`/images/*` via Cloudinary)
- Serve directly from Cloudinary CDN URLs.
- CloudFront sits in front for unified domain.
