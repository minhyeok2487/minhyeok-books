---
title: Installation
description: Set up your development environment and create your first Next.js project.
---

# Installation

This section covers everything you need to install and set up a new Next.js project on your machine.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** version 18.17 or later
- **npm**, **yarn**, or **pnpm** as your package manager
- A code editor (we recommend **VS Code**)

You can verify your Node.js installation by running:

```bash
node --version
# v20.11.0

npm --version
# 10.2.0
```

## Creating a New Project

The fastest way to create a new Next.js application is using `create-next-app`:

```bash
npx create-next-app@latest my-nextjs-app
```

You will be prompted with several configuration options:

```
Would you like to use TypeScript? Yes
Would you like to use ESLint? Yes
Would you like to use Tailwind CSS? Yes
Would you like to use `src/` directory? No
Would you like to use App Router? Yes
Would you like to customize the default import alias? No
```

### Using Yarn or pnpm

If you prefer a different package manager:

```bash
# Using yarn
yarn create next-app my-nextjs-app

# Using pnpm
pnpm create next-app my-nextjs-app
```

## Project Structure

After creation, your project will have this structure:

```
my-nextjs-app/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── public/
│   └── favicon.ico
├── next.config.ts
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

### Key Files and Directories

| File/Directory | Purpose |
|---|---|
| `app/` | App Router pages and layouts |
| `app/layout.tsx` | Root layout component |
| `app/page.tsx` | Home page component |
| `public/` | Static assets served at root |
| `next.config.ts` | Next.js configuration |
| `tsconfig.json` | TypeScript configuration |

## Running the Development Server

Start the development server:

```bash
cd my-nextjs-app
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should see the default Next.js welcome page.

## Verification Steps

To confirm everything is working properly:

1. The development server starts without errors on port 3000
2. Hot module replacement (HMR) works when you edit `app/page.tsx`
3. TypeScript compilation shows no errors in the terminal

Try modifying the home page to verify HMR:

```tsx
// app/page.tsx
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="text-3xl font-bold">Hello, Next.js!</h1>
    </main>
  );
}
```

Save the file and watch the browser update automatically.

## Next Steps

Now that your project is set up, let's move on to [Configuration](configuration.md) to customize your development environment.
