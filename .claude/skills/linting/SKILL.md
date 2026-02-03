# Linting Skill

## When to Apply
- After every Write/Edit operation
- Before committing
- During code review

## Linters by Language

### TypeScript/JavaScript
```bash
# ESLint (linting)
pnpm exec eslint --fix {file}
bun run lint:file -- {file}

# Prettier (formatting)
pnpm exec prettier --write {file}
bun run format

# TypeScript (type checking)
pnpm exec tsc --noEmit
bun run typecheck
```

### Python
```bash
# Ruff (lint + format, replaces Black, isort, Flake8)
ruff check --fix {file}
ruff format {file}

# Type checking
mypy {file}
pyright {file}
```

### Rust
```bash
# Clippy (lint)
cargo clippy -- -D warnings

# Format
cargo fmt

# Both
cargo fmt && cargo clippy -- -D warnings
```

### Go
```bash
# Format
gofmt -w {file}

# Lint
golangci-lint run {file}

# Vet
go vet {package}
```

### Java
```bash
# Spotless (format)
./gradlew spotlessApply

# Checkstyle (lint)
./gradlew checkstyleMain
```

### C++
```bash
# Format
clang-format -i {file}

# Lint
clang-tidy {file}
```

### Swift
```bash
# Format
swiftformat {file}

# Lint
swiftlint --fix {file}
```

## Auto-Fix Priority

1. Run formatter first (handles most issues)
2. Run linter with --fix
3. Manual fixes for remaining issues

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Unused import | Remove it |
| Missing semicolon | Add it (or configure no-semi) |
| Inconsistent quotes | Use single quotes |
| Long lines | Break into multiple lines |
| Trailing whitespace | Trim it |
