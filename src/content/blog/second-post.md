---
title: "Things I Wish I Knew Earlier About TypeScript"
description: "A few TypeScript patterns that made my code significantly better."
date: 2024-03-10
tags: ["TypeScript", "web development"]
draft: false
---

After a year of writing TypeScript seriously, here are the patterns I wish I'd known from the start.

## Discriminated Unions

Instead of optional fields, model your state explicitly:

```typescript
type Result<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };
```

This makes impossible states actually impossible.

## `satisfies` Operator

TypeScript 4.9's `satisfies` validates a value against a type without widening it — you get both type safety and autocomplete on the inferred type.

```typescript
const config = {
  port: 3000,
  host: 'localhost',
} satisfies Record<string, string | number>;
```
