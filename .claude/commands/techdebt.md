---
name: techdebt
description: Find and kill duplicated code and technical debt
---

# Technical Debt Hunter

Run this at the end of every session to clean up technical debt.

## Scan for Issues

### 1. Find Duplicated Code
```bash
# Look for similar code blocks
# Use jscpd for JS/TS
npx jscpd --min-lines 5 --min-tokens 50 .

# Or manual grep for patterns
grep -r "TODO" --include="*.ts" --include="*.tsx" .
grep -r "FIXME" --include="*.ts" --include="*.tsx" .
grep -r "HACK" --include="*.ts" --include="*.tsx" .
```

### 2. Find Unused Exports
```bash
# TypeScript
npx ts-prune

# Or check for unused files
npx unimported
```

### 3. Find Unused Dependencies
```bash
# JavaScript/TypeScript
npx depcheck

# Python
pip-autoremove --list
```

### 4. Find Large Files
```bash
find . -name "*.ts" -o -name "*.tsx" | xargs wc -l | sort -n | tail -20
```

### 5. Find Complex Functions
```bash
# Look for functions over 50 lines
# Look for deeply nested code (4+ levels)
```

## Cleanup Actions

1. **Extract Duplicates**
   - Identify repeated patterns
   - Create shared utility/hook/component
   - Replace duplicates with imports

2. **Remove Dead Code**
   - Delete unused exports
   - Remove commented-out code
   - Clean up unused variables

3. **Update Dependencies**
   - Remove unused deps
   - Update outdated deps
   - Check for security issues

4. **Simplify Complex Code**
   - Extract helper functions
   - Reduce nesting
   - Add early returns

## Report Format

```markdown
## Tech Debt Report

### Duplicated Code Found
- [file1] and [file2]: [description]

### Unused Code
- [file]: [export name]

### TODOs/FIXMEs
- [file:line]: [todo text]

### Recommendations
1. [action item]
```
