---
title: Quick Start
description: Set up a TypeScript project from scratch and start writing type-safe code immediately.
---

# Quick Start Guide

This guide walks you through setting up a TypeScript project from scratch. By the end, you will have a fully configured project ready for development.

## Project Setup

Create a new directory and initialize the project:

```bash
mkdir my-ts-project
cd my-ts-project
npm init -y
```

Install TypeScript as a development dependency:

```bash
npm install --save-dev typescript @types/node
```

## Configuring tsconfig.json

Initialize the TypeScript configuration:

```bash
npx tsc --init
```

Here is a recommended `tsconfig.json` for a Node.js project:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### Key Configuration Options

| Option | Value | Purpose |
|---|---|---|
| `strict` | `true` | Enables all strict type checking |
| `target` | `ES2022` | Output JavaScript version |
| `module` | `NodeNext` | Module system for Node.js |
| `outDir` | `./dist` | Compiled output directory |
| `rootDir` | `./src` | Source code directory |
| `sourceMap` | `true` | Enables debugging support |

## Writing Your First Module

Create the source directory and your first file:

```bash
mkdir src
```

### Creating a Type-Safe Module

```typescript
// src/models.ts
export interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export type CreateTaskInput = Omit<Task, 'id' | 'createdAt'>;
```

### Implementing Business Logic

```typescript
// src/task-manager.ts
import { Task, CreateTaskInput } from './models.js';

export class TaskManager {
  private tasks: Map<number, Task> = new Map();
  private nextId = 1;

  create(input: CreateTaskInput): Task {
    const task: Task = {
      ...input,
      id: this.nextId++,
      createdAt: new Date(),
    };
    this.tasks.set(task.id, task);
    return task;
  }

  getById(id: number): Task | undefined {
    return this.tasks.get(id);
  }

  getAll(): Task[] {
    return Array.from(this.tasks.values());
  }

  complete(id: number): Task {
    const task = this.tasks.get(id);
    if (!task) {
      throw new Error(`Task with id ${id} not found`);
    }
    task.completed = true;
    return task;
  }

  getByPriority(priority: Task['priority']): Task[] {
    return this.getAll().filter(task => task.priority === priority);
  }
}
```

### Entry Point

```typescript
// src/index.ts
import { TaskManager } from './task-manager.js';

const manager = new TaskManager();

// Create some tasks
const task1 = manager.create({
  title: 'Learn TypeScript basics',
  completed: false,
  priority: 'high',
});

const task2 = manager.create({
  title: 'Set up project configuration',
  completed: false,
  priority: 'medium',
});

const task3 = manager.create({
  title: 'Write unit tests',
  completed: false,
  priority: 'low',
});

console.log('All tasks:', manager.getAll());

// Complete a task
manager.complete(task1.id);
console.log('Completed task:', manager.getById(task1.id));

// Filter by priority
const highPriority = manager.getByPriority('high');
console.log('High priority tasks:', highPriority);
```

## Adding Scripts

Update your `package.json` with build and run scripts:

```json
{
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsc --watch",
    "typecheck": "tsc --noEmit"
  }
}
```

## Build and Run

Compile and run your project:

```bash
# Build the project
npm run build

# Run the compiled output
npm start
```

You should see the task output in your terminal:

```
All tasks: [
  { id: 1, title: 'Learn TypeScript basics', completed: false, priority: 'high', createdAt: ... },
  { id: 2, title: 'Set up project configuration', completed: false, priority: 'medium', createdAt: ... },
  { id: 3, title: 'Write unit tests', completed: false, priority: 'low', createdAt: ... }
]
```

## Adding Type Checking to CI

Create a type-check step that can run in your CI pipeline:

```bash
# This checks types without generating output files
npm run typecheck
```

## Common Patterns

### Error Handling with Types

```typescript
type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };

function safeParse(json: string): Result<unknown> {
  try {
    return { success: true, data: JSON.parse(json) };
  } catch (e) {
    return { success: false, error: e as Error };
  }
}

const result = safeParse('{"name": "Alice"}');
if (result.success) {
  console.log(result.data); // Type is unknown
} else {
  console.error(result.error.message); // Type is Error
}
```

### Generic Utility Functions

```typescript
function groupBy<T>(items: T[], key: keyof T): Map<T[keyof T], T[]> {
  const map = new Map<T[keyof T], T[]>();
  for (const item of items) {
    const value = item[key];
    const group = map.get(value) ?? [];
    group.push(item);
    map.set(value, group);
  }
  return map;
}
```

## Next Steps

You now have a working TypeScript project. From here you can:

- Add a testing framework like Vitest or Jest
- Set up ESLint with TypeScript rules
- Explore advanced types like mapped types and conditional types
- Add a build tool like tsup or esbuild for faster builds
