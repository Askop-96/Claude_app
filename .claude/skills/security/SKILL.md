# Security Skill

## When to Apply
- When handling user input
- When accessing databases
- When making external requests
- When handling authentication/authorization
- Before any PR merge

## OWASP Top 10 Prevention

### 1. Injection Prevention
```typescript
// SQL - Use parameterized queries
// WRONG
const query = `SELECT * FROM users WHERE id = ${userId}`;

// CORRECT
const query = 'SELECT * FROM users WHERE id = ?';
db.query(query, [userId]);

// Or use ORM
const user = await prisma.user.findUnique({ where: { id: userId } });
```

### 2. Input Validation
```typescript
// Use Zod for validation
import { z } from 'zod';

const UserInput = z.object({
  email: z.string().email(),
  age: z.number().min(0).max(150),
  name: z.string().min(1).max(100),
});

function handleInput(data: unknown) {
  const validated = UserInput.parse(data);
  // Now safe to use
}
```

### 3. Output Encoding
```typescript
// React auto-escapes by default
<div>{userInput}</div> // Safe

// NEVER use dangerouslySetInnerHTML with user input
<div dangerouslySetInnerHTML={{__html: userInput}} /> // DANGEROUS
```

### 4. Authentication
```typescript
// Use established libraries
// - NextAuth.js
// - Passport.js
// - Auth0

// Never store passwords in plain text
import bcrypt from 'bcrypt';
const hash = await bcrypt.hash(password, 10);
```

### 5. Authorization
```typescript
// Always check permissions
async function deletePost(userId: string, postId: string) {
  const post = await getPost(postId);

  if (post.authorId !== userId && !isAdmin(userId)) {
    throw new ForbiddenError('Not authorized');
  }

  await deletePostFromDb(postId);
}
```

## Security Checklist

- [ ] No secrets in code (use env vars)
- [ ] Input validation on all endpoints
- [ ] SQL queries parameterized
- [ ] XSS prevention (output encoding)
- [ ] CSRF tokens for state changes
- [ ] Rate limiting on auth endpoints
- [ ] Secure session management
- [ ] HTTPS enforced
- [ ] Security headers set
- [ ] Dependencies audited

## Scan Commands

```bash
# JavaScript/TypeScript
npm audit
pnpm audit
snyk test

# Python
pip-audit
bandit -r .
safety check

# Rust
cargo audit

# Go
govulncheck ./...

# Container
trivy image {image}
```
