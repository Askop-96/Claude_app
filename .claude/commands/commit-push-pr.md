---
name: commit-push-pr
description: Commit current changes, push to remote, and open a PR
---

# Commit, Push, and Open PR

Execute this workflow to commit, push, and create a PR for the current changes.

## Pre-flight Checks

First, gather context:

```bash
# Get current branch
git branch --show-current

# Get status
git status

# Get diff summary
git diff --stat

# Check for uncommitted changes
git diff --name-only
```

## Workflow

1. **Stage Changes**
   - Review what will be committed
   - Stage relevant files (not .env, secrets, etc.)

2. **Create Commit**
   - Write clear, concise commit message
   - Follow conventional commits format:
     - `feat:` new feature
     - `fix:` bug fix
     - `docs:` documentation
     - `refactor:` code refactoring
     - `test:` adding tests
     - `chore:` maintenance

3. **Push to Remote**
   ```bash
   git push -u origin $(git branch --show-current)
   ```

4. **Create PR**
   ```bash
   gh pr create --title "Title" --body "Description"
   ```

## PR Template

```markdown
## Summary
[1-3 bullet points describing changes]

## Changes
- [File/component]: [what changed]

## Test Plan
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing done

## Screenshots (if UI changes)
[Add screenshots]
```
