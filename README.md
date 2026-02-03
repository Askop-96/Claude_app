# Claude Code Monorepo Intelligence System

> Your AI pair programmer, supercharged. Based on official best practices from the Claude Code team at Anthropic.

---

## Quick Start

```bash
# Clone and navigate to the project
cd Claude_app

# Start Claude Code
claude

# That's it! Claude will automatically load the CLAUDE.md configuration
```

---

## How to Use

### 1. Start Every Task in Plan Mode

```
> shift+tab (twice)  # Enter plan mode
> "I want to add user authentication"
```

Go back and forth until the plan is solid, then switch to auto-accept mode.

### 2. Use Slash Commands

| Command | What it does |
|---------|--------------|
| `/commit-push-pr` | Commit, push, and create a PR |
| `/techdebt` | Find and fix duplicated code |

### 3. Leverage Subagents

```
> "use subagents to explore the codebase"
> "use 5 subagents in parallel to find all API endpoints"
```

Available agents:
- `build-validator` - Validates builds
- `code-architect` - Design decisions
- `code-simplifier` - Cleans up code after you're done
- `code-reviewer` - Reviews as staff engineer
- `verify-app` - E2E testing
- `security-auditor` - Security audit

### 4. Let Claude Fix Things

```
> "Go fix the failing CI tests"
> "Fix all TypeScript errors"
> "Fix this bug: [paste Slack thread or error]"
```

### 5. Power Prompts

```
> "Grill me on these changes and don't make a PR until I pass your test"
> "Prove to me this works"
> "Knowing everything you know now, scrap this and implement the elegant solution"
```

---

## Project Structure

```
/
├── CLAUDE.md                 # Main AI configuration (READ THIS)
├── .claude/
│   ├── settings.json        # Hooks & permissions
│   ├── agents/              # Custom subagents
│   ├── skills/              # Reusable skills
│   ├── commands/            # Slash commands
│   └── hooks/               # Event handlers
├── .mcp.json                # MCP integrations (Slack, GitHub)
│
├── apps/                    # Applications
│   ├── web/                # Frontend (React/Next.js)
│   └── api/                # Backend API
│
├── packages/               # Shared packages
│   └── ui/                 # UI component library
│
├── libs/                   # Language-specific libraries
│   ├── python/
│   ├── rust/
│   └── go/
│
├── services/              # Microservices
├── tools/                 # Build tools & scripts
├── docs/                  # Documentation
└── infrastructure/        # IaC (K8s, Terraform)
```

---

## Language Support

Each language has a **Gateway** with automatic lint/fix/test:

| Gateway | Languages | Auto-Actions |
|---------|-----------|--------------|
| `GATEWAY:TS` | TypeScript, JavaScript, React | ESLint, Prettier, TSC |
| `GATEWAY:PY` | Python | Ruff, MyPy, Pytest |
| `GATEWAY:RS` | Rust | Clippy, Rustfmt, Cargo |
| `GATEWAY:GO` | Go | gofmt, golangci-lint |
| `GATEWAY:JAVA` | Java | Spotless, Checkstyle |
| `GATEWAY:CS` | C# | dotnet format |
| `GATEWAY:CPP` | C++ | clang-format, clang-tidy |
| `GATEWAY:SWIFT` | Swift | SwiftFormat, SwiftLint |

---

## Key Principles

### 1. Fix NOW, Never Later
```
❌ "TODO: fix later"
❌ "FIXME: come back to this"
✅ Fix immediately in the same commit
```

### 2. Validate Before Action
```
Before implementing anything:
1. Search official docs
2. Find 3+ sources confirming approach
3. Consider what could go wrong
4. Then implement
```

### 3. Verification is Everything
```
"Give Claude a way to verify its work.
 If Claude has that feedback loop, it will
 2-3x the quality of the final result."
 - Claude Code Team
```

---

## Pro Tips

### Run Multiple Claudes in Parallel
```bash
# Create worktrees
git worktree add .claude/worktrees/feature-a origin/main
git worktree add .claude/worktrees/feature-b origin/main

# Run Claude in each (separate terminals)
cd .claude/worktrees/feature-a && claude
cd .claude/worktrees/feature-b && claude
```

### Use Voice (3x faster)
- macOS: `fn` key twice
- Speak your prompts instead of typing

### Terminal Setup
- **Recommended**: Ghostty terminal
- Use `/statusline` to show context usage
- Color-code your terminal tabs

### Update CLAUDE.md When Claude Makes Mistakes
```
> "Update your CLAUDE.md so you don't make that mistake again"
```

---

## Common Workflows

### Adding a Feature
```
1. > shift+tab (plan mode)
2. > "I want to add [feature]. Plan this."
3. > Review and refine plan
4. > shift+tab (auto-accept mode)
5. > "Implement the plan"
6. > /commit-push-pr
```

### Fixing a Bug
```
> "Fix this: [paste error or Slack thread]"
```

### Code Review
```
> "Review this PR as a staff engineer. Be thorough."
```

### End of Session Cleanup
```
> /techdebt
```

---

## Files That Matter

| File | Purpose |
|------|---------|
| `CLAUDE.md` | Main rules & patterns |
| `.claude/settings.json` | Hooks & permissions |
| `.claude/agents/*.md` | Subagent definitions |
| `.claude/skills/*/SKILL.md` | Reusable skills |
| `.claude/commands/*.md` | Slash commands |
| `apps/*/CLAUDE.md` | App-specific context |
| `libs/*/CLAUDE.md` | Language-specific context |

---

## Need Help?

- **Claude Code Docs**: https://code.claude.com/docs
- **Best Practices**: https://www.anthropic.com/engineering/claude-code-best-practices
- **Report Issues**: https://github.com/anthropics/claude-code/issues

---

## Philosophy

```
┌─────────────────────────────────────────────────────────────┐
│  "The most important thing to get great results out of     │
│   Claude Code is to give Claude a way to verify its work.  │
│   If Claude has that feedback loop, it will 2-3x the       │
│   quality of the final result."                            │
│                                                            │
│                              - Claude Code Team, Anthropic │
└─────────────────────────────────────────────────────────────┘
```

---

*Built with best practices from the Claude Code team at Anthropic.*
