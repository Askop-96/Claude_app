# API Service Context

> **Package**: apps/api
> **Type**: Backend API Service
> **Stack**: Node.js, TypeScript, REST/GraphQL

## Tech Stack

```yaml
runtime: Node.js / Bun
framework: Express / Fastify / Hono
language: TypeScript (strict mode)
database: PostgreSQL / MySQL / MongoDB
orm: Prisma / Drizzle
validation: Zod
testing: Vitest
```

## Directory Structure

```
apps/api/
├── src/
│   ├── routes/          # API route handlers
│   ├── controllers/     # Business logic controllers
│   ├── services/        # Business logic services
│   ├── middleware/      # Express/Fastify middleware
│   ├── db/              # Database client and migrations
│   ├── utils/           # Utilities
│   └── types/           # TypeScript types
├── prisma/              # Prisma schema and migrations
├── tests/               # Test files
└── CLAUDE.md           # This file
```

## Coding Patterns

### Route Handler Pattern
```typescript
// routes/users.ts
import { z } from 'zod';

const CreateUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(100),
});

export async function createUser(req: Request, res: Response) {
  // Validate input
  const data = CreateUserSchema.parse(req.body);

  // Business logic
  const user = await userService.create(data);

  // Return response
  return res.status(201).json(user);
}
```

### Service Pattern
```typescript
// services/user.service.ts
export class UserService {
  constructor(private db: Database) {}

  async create(data: CreateUserInput): Promise<User> {
    // Validate business rules
    const existing = await this.db.user.findUnique({
      where: { email: data.email }
    });
    if (existing) {
      throw new ConflictError('Email already exists');
    }

    // Create user
    return this.db.user.create({ data });
  }
}
```

## Security Rules

1. Always validate input with Zod
2. Use parameterized queries (Prisma handles this)
3. Never expose internal errors to clients
4. Rate limit all endpoints
5. Authenticate before authorize
6. Log security events

## Commands

```bash
# Development
bun run dev

# Build
bun run build

# Test
bun run test

# Database
bun run db:migrate
bun run db:seed
```
