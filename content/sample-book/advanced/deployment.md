---
title: Deployment
description: Deploy your Next.js application to production using Vercel, Docker, or self-hosted solutions.
---

# Deployment

Once your Next.js application is ready for production, you have several deployment options. This chapter covers the most common approaches.

## Deploying to Vercel

Vercel is the platform built by the creators of Next.js and provides the smoothest deployment experience.

### Steps to Deploy

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Sign up at [vercel.com](https://vercel.com)
3. Click "New Project" and import your repository
4. Configure your project settings:

```
Framework Preset: Next.js
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

5. Add your environment variables in the Vercel dashboard
6. Click "Deploy"

### Vercel Configuration

Create a `vercel.json` file for advanced configuration:

```json
{
  "regions": ["iad1"],
  "functions": {
    "app/api/**/*.ts": {
      "maxDuration": 30
    }
  },
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "no-store" }
      ]
    }
  ]
}
```

### Preview Deployments

Every pull request automatically gets a preview deployment URL. This is useful for:

- Testing changes before merging
- Sharing progress with team members
- Running end-to-end tests against a live URL

## Docker Deployment

For self-hosted environments, Docker provides a consistent deployment method.

### Dockerfile

Create a multi-stage `Dockerfile` in your project root:

```dockerfile
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# Build the application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

### Building and Running

Build and run the Docker image:

```bash
# Build the image
docker build -t my-nextjs-app .

# Run the container
docker run -p 3000:3000 \
  -e DATABASE_URL=postgresql://user:pass@host:5432/db \
  -e NEXTAUTH_SECRET=your-secret \
  my-nextjs-app
```

### Docker Compose

For applications with multiple services, use `docker-compose.yml`:

```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - '3000:3000'
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/mydb
    depends_on:
      - db

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: password
      POSTGRES_DB: mydb
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

## Environment Variables in Production

Managing environment variables securely in production is critical:

### Best Practices

- Never commit `.env.local` or secrets to version control
- Use your hosting platform's built-in environment variable management
- Rotate secrets regularly
- Use different values for staging and production

### Required Variables Checklist

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | Database connection string |
| `NEXTAUTH_SECRET` | Yes | Authentication secret key |
| `NEXTAUTH_URL` | Yes | Canonical URL of the app |
| `API_KEY` | Depends | External API credentials |

## Standalone Output Mode

For Docker deployments, enable standalone output in `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  output: 'standalone',
};
```

This creates a self-contained build at `.next/standalone` that includes only the files needed to run in production, significantly reducing the image size.

## Performance Monitoring

After deployment, monitor your application's performance:

```tsx
// app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
```

## Summary

Choose your deployment strategy based on your requirements:

- **Vercel**: Best for most projects, zero-config, automatic previews
- **Docker**: Best for self-hosted, custom infrastructure, or air-gapped environments
- **Static Export**: Best for simple sites that can be served from a CDN
