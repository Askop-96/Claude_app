# Web Application Context

> **Package**: apps/web
> **Type**: Frontend Web Application
> **Stack**: React, TypeScript, TailwindCSS

## Tech Stack

```yaml
framework: React 18+ / Next.js / Remix
language: TypeScript (strict mode)
styling: TailwindCSS
state: React Query / Zustand
testing: Vitest / React Testing Library
bundler: Vite / Turbopack
```

## Directory Structure

```
apps/web/
├── src/
│   ├── app/              # App router (Next.js) or routes
│   ├── components/       # React components
│   │   ├── ui/          # Base UI components
│   │   └── features/    # Feature-specific components
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utilities and helpers
│   ├── stores/          # State management
│   └── types/           # TypeScript types
├── public/              # Static assets
├── tests/               # Test files
└── CLAUDE.md           # This file
```

## Coding Patterns

### Component Pattern
```tsx
// Use functional components with TypeScript
type ButtonProps = {
  variant: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
};

export function Button({ variant, children, onClick }: ButtonProps) {
  return (
    <button
      className={cn(
        'px-4 py-2 rounded-md',
        variant === 'primary' && 'bg-blue-500 text-white',
        variant === 'secondary' && 'bg-gray-200 text-gray-800'
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

### Hook Pattern
```tsx
export function useFeature() {
  const [state, setState] = useState<State>(initialState);

  const action = useCallback(() => {
    // Implementation
  }, [dependencies]);

  return { state, action };
}
```

## Commands

```bash
# Development
bun run dev

# Build
bun run build

# Test
bun run test

# Lint
bun run lint

# Type check
bun run typecheck
```

## Rules

1. Components max 200 lines
2. No `any` types
3. Use `type` not `interface`
4. Never use `enum` - use string unions
5. Mobile-first responsive design
6. Accessibility: WCAG 2.1 AA minimum
