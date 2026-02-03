# UI Component Library Context

> **Package**: packages/ui
> **Type**: Shared UI Components
> **Stack**: React, TypeScript, TailwindCSS

## Purpose

Shared UI component library used across all web applications.

## Directory Structure

```
packages/ui/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   └── index.ts
│   │   ├── Input/
│   │   ├── Modal/
│   │   └── ...
│   ├── hooks/
│   ├── utils/
│   └── index.ts         # Public exports
├── package.json
└── CLAUDE.md
```

## Component Structure

Each component should have:
```
ComponentName/
├── ComponentName.tsx      # Main component
├── ComponentName.test.tsx # Tests
├── ComponentName.stories.tsx # Storybook (optional)
└── index.ts              # Export
```

## Component Template

```tsx
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cn } from '../utils/cn';

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium',
          'focus-visible:outline-none focus-visible:ring-2',
          'disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-primary text-white hover:bg-primary/90': variant === 'primary',
            'bg-secondary text-secondary-foreground': variant === 'secondary',
            'hover:bg-accent': variant === 'ghost',
          },
          {
            'h-8 px-3 text-sm': size === 'sm',
            'h-10 px-4': size === 'md',
            'h-12 px-6 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
```

## Rules

1. All components must be accessible (ARIA)
2. All components must be keyboard navigable
3. Use `forwardRef` for all components
4. Props should use discriminated unions
5. Export from index.ts only
6. Every component needs tests
