#!/bin/bash
# Stop hook - runs final validation when Claude session ends

echo "Running final validation..."

# Check for uncommitted changes
if [ -n "$(git status --porcelain 2>/dev/null)" ]; then
    echo "WARNING: Uncommitted changes detected"
    git status --short
fi

# Check for TODO/FIXME without ticket reference
TODOS=$(grep -r "TODO\|FIXME" --include="*.ts" --include="*.tsx" --include="*.py" --include="*.rs" --include="*.go" . 2>/dev/null | grep -v node_modules | grep -v ".git" | head -10)
if [ -n "$TODOS" ]; then
    echo "WARNING: Found TODO/FIXME comments:"
    echo "$TODOS"
fi

# Run type check if TypeScript project
if [ -f "tsconfig.json" ]; then
    echo "Running type check..."
    if command -v bun &> /dev/null; then
        bun run typecheck 2>/dev/null || echo "Type check failed or not configured"
    elif command -v pnpm &> /dev/null; then
        pnpm exec tsc --noEmit 2>/dev/null || echo "Type check failed or not configured"
    fi
fi

# Run lint check
if [ -f "package.json" ]; then
    echo "Running lint check..."
    if command -v bun &> /dev/null; then
        bun run lint 2>/dev/null || echo "Lint failed or not configured"
    elif command -v pnpm &> /dev/null; then
        pnpm run lint 2>/dev/null || echo "Lint failed or not configured"
    fi
fi

echo "Final validation complete"
exit 0
