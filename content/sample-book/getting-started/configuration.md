---
title: Configuration
description: Configure your Next.js project with environment variables, custom settings, and optimization options.
---

# Configuration

Next.js provides a flexible configuration system that allows you to customize nearly every aspect of your application. This chapter covers the most important configuration options.

## Environment Variables

Next.js has built-in support for environment variables. Create a `.env.local` file in your project root:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
DATABASE_POOL_SIZE=10

# Authentication
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# External APIs
API_BASE_URL=https://api.example.com
API_KEY=your-api-key

# Public variables (accessible in browser)
NEXT_PUBLIC_APP_NAME=My Next.js App
NEXT_PUBLIC_API_URL=https://api.example.com/v1
```

### Environment Variable Hierarchy

Next.js loads environment variables in this order (later files take precedence):

1. `.env` - Default for all environments
2. `.env.local` - Local overrides (not committed to git)
3. `.env.development` / `.env.production` - Environment-specific
4. `.env.development.local` / `.env.production.local` - Local environment-specific

### Accessing Variables

Server-side variables are accessible through `process.env`:

```tsx
// This only works in Server Components and API routes
const dbUrl = process.env.DATABASE_URL;
```

For client-side access, prefix variables with `NEXT_PUBLIC_`:

```tsx
// This works in both server and client components
const appName = process.env.NEXT_PUBLIC_APP_NAME;
```

## Next.js Configuration File

The `next.config.ts` file allows you to customize the build and runtime behavior:

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Enable React strict mode for development
  reactStrictMode: true,

  // Configure image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.example.com',
        port: '',
        pathname: '/uploads/**',
      },
    ],
  },

  // Custom redirects
  async redirects() {
    return [
      {
        source: '/old-page',
        destination: '/new-page',
        permanent: true,
      },
    ];
  },

  // Custom headers
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
    ];
  },
};

export default nextConfig;
```

## TypeScript Configuration

The default `tsconfig.json` is usually sufficient, but here are some useful additions:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "strict": true,
    "paths": {
      "@/*": ["./*"],
      "@/components/*": ["./components/*"],
      "@/lib/*": ["./lib/*"]
    }
  }
}
```

### Path Aliases

Path aliases simplify imports across your project:

```tsx
// Instead of this:
import { Button } from '../../../components/ui/Button';

// You can write:
import { Button } from '@/components/ui/Button';
```

## Configuration Options Reference

| Option | Type | Default | Description |
|---|---|---|---|
| `reactStrictMode` | `boolean` | `false` | Enables React strict mode |
| `output` | `string` | `undefined` | Set to `'standalone'` for Docker |
| `basePath` | `string` | `''` | URL base path prefix |
| `trailingSlash` | `boolean` | `false` | Append trailing slashes to URLs |
| `compress` | `boolean` | `true` | Enable gzip compression |
| `poweredByHeader` | `boolean` | `true` | Include X-Powered-By header |

## Next Steps

With your project configured, you are ready to explore [Advanced Topics](../advanced/deployment.md) including deployment and optimization strategies.
