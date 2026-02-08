---
title: Type System
description: Learn the fundamentals of TypeScript's type system including primitives, interfaces, and type aliases.
---

# The TypeScript Type System

TypeScript's type system is one of the most comprehensive among mainstream programming languages. Understanding it is the foundation for writing robust TypeScript code.

## Primitive Types

TypeScript includes all the JavaScript primitive types with explicit annotations:

```typescript
// Basic primitives
const name: string = 'Alice';
const age: number = 30;
const isActive: boolean = true;
const nothing: null = null;
const notDefined: undefined = undefined;

// BigInt and Symbol
const bigNumber: bigint = 100n;
const uniqueKey: symbol = Symbol('key');
```

### Type Inference

TypeScript can often infer types without explicit annotations:

```typescript
// TypeScript infers these types automatically
let count = 0;           // inferred as number
let greeting = 'hello';  // inferred as string
let items = [1, 2, 3];   // inferred as number[]
```

**Rule of thumb**: Let TypeScript infer types when the type is obvious from the value. Add explicit annotations for function parameters, complex objects, and when the inference is not what you want.

## Arrays and Tuples

Arrays can be typed using two syntaxes:

```typescript
// Array types
const numbers: number[] = [1, 2, 3];
const names: Array<string> = ['Alice', 'Bob'];

// Tuple types (fixed-length arrays with specific types)
const point: [number, number] = [10, 20];
const record: [string, number, boolean] = ['Alice', 30, true];

// Readonly arrays
const frozen: readonly number[] = [1, 2, 3];
// frozen.push(4); // Error: Property 'push' does not exist
```

## Interfaces

Interfaces define the shape of objects:

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;           // optional property
  readonly createdAt: Date; // cannot be modified after creation
}

const user: User = {
  id: 1,
  name: 'Alice',
  email: 'alice@example.com',
  createdAt: new Date(),
};
```

### Extending Interfaces

Interfaces can extend other interfaces:

```typescript
interface Animal {
  name: string;
  sound(): string;
}

interface Dog extends Animal {
  breed: string;
  fetch(): void;
}

const dog: Dog = {
  name: 'Rex',
  breed: 'German Shepherd',
  sound() { return 'Woof!'; },
  fetch() { console.log('Fetching...'); },
};
```

## Type Aliases

Type aliases create new names for types:

```typescript
// Simple alias
type ID = string | number;

// Object type
type Point = {
  x: number;
  y: number;
};

// Function type
type Formatter = (value: string) => string;

// Complex types
type Result<T> = {
  data: T;
  error: string | null;
  loading: boolean;
};
```

### Interface vs Type

| Feature | Interface | Type Alias |
|---|---|---|
| Object shapes | Yes | Yes |
| Extend/inherit | `extends` keyword | Intersection `&` |
| Declaration merging | Yes | No |
| Union types | No | Yes |
| Mapped types | No | Yes |
| Primitive aliases | No | Yes |

## Union and Intersection Types

Union types represent values that can be one of several types:

```typescript
// Union type
type Status = 'pending' | 'active' | 'inactive';
type StringOrNumber = string | number;

function formatId(id: string | number): string {
  if (typeof id === 'string') {
    return id.toUpperCase();
  }
  return id.toString();
}
```

Intersection types combine multiple types:

```typescript
// Intersection type
type HasName = { name: string };
type HasAge = { age: number };
type Person = HasName & HasAge;

const person: Person = {
  name: 'Alice',
  age: 30,
};
```

## Enums

Enums define a set of named constants:

```typescript
// Numeric enum
enum Direction {
  Up,      // 0
  Down,    // 1
  Left,    // 2
  Right,   // 3
}

// String enum
enum Color {
  Red = '#ff0000',
  Green = '#00ff00',
  Blue = '#0000ff',
}

// Usage
const dir: Direction = Direction.Up;
const color: Color = Color.Red;
```

### Const Enums

For better performance, use const enums which are inlined at compile time:

```typescript
const enum HttpStatus {
  OK = 200,
  NotFound = 404,
  ServerError = 500,
}

// Compiles to: const status = 200;
const status = HttpStatus.OK;
```

## Type Narrowing

TypeScript narrows types based on control flow:

```typescript
function processValue(value: string | number | null) {
  // Type is string | number | null
  if (value === null) {
    return 'No value';
  }
  // Type is string | number
  if (typeof value === 'string') {
    return value.toUpperCase(); // Type is string
  }
  return value.toFixed(2); // Type is number
}
```

## Summary

The TypeScript type system provides a rich set of tools for describing your data:

- **Primitive types** for basic values
- **Interfaces** for object shapes and contracts
- **Type aliases** for complex type compositions
- **Union and intersection types** for flexible type combinations
- **Enums** for named constants
- **Type narrowing** for safe type-specific operations

Next, explore the [Quick Start Guide](../guides/quick-start.md) to put these concepts into practice.
