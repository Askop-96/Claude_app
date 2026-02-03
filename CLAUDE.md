# CLAUDE.md - Enterprise Monorepo Intelligence System

> **Philosophy**: Fix NOW, never later. Zero tolerance for deferred issues.
> **Approach**: K-Validate before action. Research > Assume.
> **Model**: Use Opus 4.5 with thinking for everything. Better tool use = faster results.

---

## CREATOR'S GOLDEN RULES (From Claude Code Team)

These are the official best practices from the Claude Code creator at Anthropic:

### 1. Work in Parallel - Maximum Throughput

```yaml
PARALLEL_SESSIONS:
  - Run 3-5 git worktrees simultaneously, each with its own Claude session
  - Use shell aliases (za, zb, zc) to hop between worktrees instantly
  - Number terminal tabs 1-5, use system notifications for input requests
  - Dedicated worktrees for specific tasks: "analysis" for logs/BigQuery
  - Run 5-10 Claudes on claude.ai/code in parallel with local sessions
  - Hand off sessions to web (using &) or kick off in Chrome
  - Use Claude iOS app to start sessions on-the-go

SETUP:
  $ git worktree add .claude/worktrees/my-worktree origin/main
  $ cd .claude/worktrees/my-worktree && claude
```

### 2. Plan Mode First - Always

```yaml
PLAN_WORKFLOW:
  - Start EVERY complex task in Plan mode (shift+tab twice)
  - Pour energy into the plan so Claude can 1-shot the implementation
  - Go back and forth with Claude until the plan is solid
  - Then switch to auto-accept edits mode for execution
  - When things go sideways: STOP, switch back to Plan mode, re-plan

ADVANCED_PATTERN:
  - One Claude writes the plan
  - Spin up second Claude to review it as a "staff engineer"
  - Enter Plan mode for verification steps, not just building
```

### 3. Invest in CLAUDE.md - Compound Knowledge

```yaml
CONTINUOUS_LEARNING:
  - After EVERY correction, say: "Update your CLAUDE.md so you don't make that mistake again"
  - Claude is eerily good at writing rules for itself
  - Ruthlessly edit your CLAUDE.md over time - keep iterating
  - Target: Under 10k words for best performance
  - If Claude ignores rules, the file is probably too long

TEAM_PRACTICE:
  - Share single CLAUDE.md for the repo, check into git
  - Whole team contributes multiple times a week
  - Anytime Claude does something incorrectly → add to CLAUDE.md
  - Each team maintains their own CLAUDE.md
  - During code review: tag @claude on PRs to add things to CLAUDE.md
  - Use Claude Code GitHub action (/install-github-action)
  - This is "Compounding Engineering"
```

### 4. Claude Fixes Bugs Autonomously

```yaml
BUG_FIXING:
  - Enable Slack MCP, paste bug thread, just say "fix"
  - Say "Go fix the failing CI tests" - don't micromanage
  - Point Claude at docker logs to troubleshoot distributed systems
  - Zero context switching required

EXAMPLE:
  > fix this https://ant.slack.com/archives/...
  # Claude searches Slack, understands context, fixes the bug
```

### 5. Level Up Your Prompting

```yaml
POWER_PROMPTS:
  - "Grill me on these changes and don't make a PR until I pass your test"
  - "Prove to me this works" - have Claude diff behavior between main and feature
  - "Knowing everything you know now, scrap this and implement the elegant solution"
  - Write detailed specs to reduce ambiguity before handing work off
  - The more specific you are, the better the output
```

### 6. Terminal & Environment Setup

```yaml
RECOMMENDED_SETUP:
  terminal: Ghostty  # Synchronized rendering, 24-bit color, proper unicode
  statusline: /statusline  # Always show context usage and git branch
  tabs: Color-code and name terminal tabs
  multiplexer: tmux - one tab per task/worktree
  voice: Voice dictation (fn x2 on macOS) - 3x faster than typing
```

### 7. Slash Commands for Inner Loops

```yaml
COMMAND_STRATEGY:
  - Create slash command for ANY workflow done more than once a day
  - Saves from repeated prompting
  - Claude can use these workflows too
  - Commands checked into git in .claude/commands/
  - Use inline bash to pre-compute info (git status, etc.)

ESSENTIAL_COMMANDS:
  /commit-push-pr     # Commit, push, and open a PR
  /techdebt          # Find and kill duplicated code (run end of session)
  /sync-context      # Sync 7 days of Slack, GDrive, Asana, GitHub
```

### 8. Subagents for Common Workflows

```yaml
SUBAGENT_STRATEGY:
  - Append "use subagents" to throw more compute at problems
  - Offload individual tasks to keep main agent's context clean
  - Route permission requests to Opus 4.5 via hook
  - Think of subagents as automating common PR workflows

RECOMMENDED_SUBAGENTS:
  build-validator.md   # Validates builds
  code-architect.md    # Design decisions
  code-simplifier.md   # Simplifies code after Claude is done
  oncall-guide.md      # Oncall procedures
  verify-app.md        # End-to-end testing instructions
```

### 9. PostToolUse Hook for Auto-Format

```json
{
  "PostToolUse": [
    {
      "matcher": "Write|Edit",
      "hooks": [
        {
          "type": "command",
          "command": "bun run format || true"
        }
      ]
    }
  ]
}
```

Claude generates well-formatted code 90% of the time. The hook handles the last 10% to avoid CI formatting errors.

### 10. Pre-Allow Safe Permissions

```yaml
PERMISSION_STRATEGY:
  - DON'T use --dangerously-skip-permissions in production
  - DO use /permissions to pre-allow safe commands
  - Check these into .claude/settings.json and share with team

RECOMMENDED_ALLOWS:
  - Bash(bq query:*)           # BigQuery
  - Bash(bun run build:*)      # Build
  - Bash(bun run lint:file:*)  # Lint specific files
  - Bash(bun run test:*)       # Tests
  - Bash(bun run test:file:*)  # Test specific files
  - Bash(bun run typecheck:*)  # Type checking
  - Bash(bun test:*)           # Bun tests
  - Bash(git *)                # Git operations
```

### 11. MCP Integration for Tools

```json
// .mcp.json - Check into git, share with team
{
  "mcpServers": {
    "slack": {
      "type": "http",
      "url": "https://slack.mcp.anthropic.com/mcp"
    }
  }
}
```

Claude uses ALL tools: searches Slack, runs BigQuery, grabs Sentry logs, etc.

### 12. Long-Running Task Verification

```yaml
VERIFICATION_STRATEGIES:
  a) Prompt Claude to verify with background agent when done
  b) Use agent Stop hook for deterministic verification
  c) Use ralph-wiggum plugin for extended sessions

SANDBOX_MODE:
  - Use --permission-mode=dontAsk in sandboxed environments
  - Or --dangerously-skip-permissions (sandbox only!)
  - Let Claude cook without being blocked
```

### 13. VERIFICATION IS EVERYTHING

```yaml
CRITICAL_INSIGHT:
  "Give Claude a way to verify its work. If Claude has that
   feedback loop, it will 2-3x the quality of the final result."

VERIFICATION_BY_DOMAIN:
  web_ui: Claude Chrome extension - opens browser, tests UI, iterates
  backend: Run test suite, check logs
  mobile: Phone simulator testing
  cli: Bash command execution
  api: Integration tests, curl commands

INVESTMENT:
  - Make verification rock-solid for your domain
  - Claude tests every single change
  - Iterates until code works AND UX feels good
```

### 14. Learning with Claude

```yaml
LEARNING_FEATURES:
  - Enable "Explanatory" or "Learning" output style in /config
  - Claude explains the *why* behind changes
  - Have Claude generate visual HTML presentations for unfamiliar code
  - Ask for ASCII diagrams of protocols and codebases
  - Build spaced-repetition learning skill: you explain, Claude asks follow-ups
```

---

## CRITICAL DIRECTIVES

### The Golden Rules

```yaml
RULE_001: NEVER_DEFER_FIXES
  - Any issue discovered = immediate fix
  - No "TODO: fix later" allowed
  - 1 step or 1100 steps ahead - FIX NOW

RULE_002: VALIDATE_BEFORE_ACTION
  - Search official docs before implementing
  - Use k-voting (3+ sources confirm approach)
  - Never assume - always verify

RULE_003: PROACTIVE_RESOURCE_CREATION
  - If skill/hook/tool doesn't exist, CREATE IT
  - Build what you need to succeed
  - Prefer existing validated solutions first
```

---

## VALIDATION FRAMEWORK

### K-Voting System

Before ANY implementation:

```
K-VOTE PROCESS:
1. HYPOTHESIZE: What could go wrong? List 5+ failure modes
2. RESEARCH: Find 3+ authoritative sources (docs, papers, experts)
3. VALIDATE: Cross-reference approaches across sources
4. VOTE: Select approach with highest consensus
5. EXECUTE: Implement the validated path
6. VERIFY: Test against original hypotheses
```

### Pre-Action Checklist

```markdown
□ Searched official documentation?
□ Checked for existing patterns in codebase?
□ Identified 3+ potential failure points?
□ Found validated solution from respected source?
□ Created hypothesis of edge cases?
□ Prepared rollback strategy?
```

---

## MONOREPO ARCHITECTURE

### Directory Taxonomy

```
/
├── CLAUDE.md                    # THIS FILE - Root intelligence
├── .claude/
│   ├── settings.json           # Hooks & preferences
│   ├── settings.local.json     # Personal (gitignored)
│   ├── agents/                 # Custom subagents
│   │   ├── validator.md        # Code validation agent
│   │   ├── researcher.md       # Documentation research agent
│   │   ├── fixer.md           # Auto-fix agent
│   │   └── architect.md       # Design decision agent
│   ├── skills/                 # Reusable skills
│   │   ├── testing/
│   │   ├── linting/
│   │   ├── security/
│   │   └── performance/
│   ├── hooks/                  # Event handlers
│   │   ├── pre-commit.py
│   │   ├── post-edit.py
│   │   └── post-write.py
│   └── commands/              # Custom slash commands
│
├── apps/                       # Application packages
│   ├── web/                   # Web application
│   │   ├── CLAUDE.md          # Web-specific context
│   │   └── .claude/skills/
│   ├── mobile/               # Mobile application
│   │   ├── CLAUDE.md
│   │   └── .claude/skills/
│   ├── api/                  # API services
│   │   ├── CLAUDE.md
│   │   └── .claude/skills/
│   └── desktop/             # Desktop application
│       ├── CLAUDE.md
│       └── .claude/skills/
│
├── packages/                  # Shared packages
│   ├── core/                 # Core business logic
│   │   └── CLAUDE.md
│   ├── ui/                   # UI components
│   │   └── CLAUDE.md
│   ├── utils/               # Utilities
│   │   └── CLAUDE.md
│   ├── config/             # Shared configurations
│   │   └── CLAUDE.md
│   └── types/              # Type definitions
│       └── CLAUDE.md
│
├── services/                # Microservices
│   ├── auth/
│   │   └── CLAUDE.md
│   ├── payments/
│   │   └── CLAUDE.md
│   └── notifications/
│       └── CLAUDE.md
│
├── libs/                    # Language-specific libraries
│   ├── python/
│   │   └── CLAUDE.md
│   ├── rust/
│   │   └── CLAUDE.md
│   ├── go/
│   │   └── CLAUDE.md
│   └── java/
│       └── CLAUDE.md
│
├── tools/                   # Build & dev tools
│   ├── scripts/
│   ├── generators/
│   └── ci/
│
├── docs/                    # Documentation
│   ├── architecture/
│   ├── api/
│   └── guides/
│
└── infrastructure/         # IaC & deployment
    ├── kubernetes/
    ├── terraform/
    └── docker/
```

---

## LANGUAGE GATEWAYS

### Gateway Pattern

Each language/framework has a **GATEWAY** - a unique identifier and validation protocol.

---

### [GATEWAY:TYPESCRIPT] TypeScript/JavaScript

```yaml
identifier: "GATEWAY:TS"
extensions: [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]
config_files: ["tsconfig.json", "package.json", "eslint.config.js"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on TS/JS files:
1. pnpm exec eslint --fix {file}        # Lint & autofix
2. pnpm exec prettier --write {file}    # Format
3. pnpm exec tsc --noEmit               # Type check
4. pnpm test --related {file}           # Run related tests
```

**Validation Sources:**
- TypeScript Handbook: https://www.typescriptlang.org/docs/
- React Docs: https://react.dev/
- MDN Web Docs: https://developer.mozilla.org/

**Best Practices:**
```typescript
// ALWAYS:
- Use strict mode ("strict": true in tsconfig)
- Prefer `const` over `let`, never `var`
- Use explicit return types on functions
- Handle all Promise rejections
- Use discriminated unions over type assertions
- Prefer `type` over `interface` for type definitions
- Use string literal unions instead of enums

// NEVER:
- Use `any` (use `unknown` + type guards)
- Ignore TypeScript errors with @ts-ignore
- Use non-null assertions (!) without validation
- Use TypeScript `enum` - use string literal unions instead

// TYPE PATTERN (CORRECT):
type Status = 'pending' | 'active' | 'completed';
type UserRole = 'admin' | 'user' | 'guest';

// ENUM PATTERN (AVOID):
// enum Status { Pending, Active, Completed }  // DON'T DO THIS
```

---

### [GATEWAY:PYTHON] Python

```yaml
identifier: "GATEWAY:PY"
extensions: [".py", ".pyi", ".pyx"]
config_files: ["pyproject.toml", "ruff.toml", "setup.py"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on Python files:
1. ruff check --fix {file}              # Lint & autofix
2. ruff format {file}                   # Format (Black-compatible)
3. mypy {file}                          # Type check
4. pytest --co -q {file}                # Verify tests exist
5. pytest {related_tests}               # Run related tests
```

**Validation Sources:**
- Python Docs: https://docs.python.org/3/
- PEP Index: https://peps.python.org/
- Real Python: https://realpython.com/

**Best Practices:**
```python
# ALWAYS:
- Use type hints (PEP 484, 585, 604)
- Use dataclasses or Pydantic for data structures
- Use pathlib over os.path
- Use f-strings for formatting
- Handle exceptions explicitly

# NEVER:
- Use mutable default arguments
- Catch bare `except:`
- Use `from module import *`
- Ignore type checker warnings
```

---

### [GATEWAY:RUST] Rust

```yaml
identifier: "GATEWAY:RS"
extensions: [".rs"]
config_files: ["Cargo.toml", "clippy.toml", "rustfmt.toml"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on Rust files:
1. cargo fmt -- {file}                  # Format
2. cargo clippy -- -D warnings          # Lint (deny warnings)
3. cargo check                          # Type check
4. cargo test                           # Run tests
```

**Validation Sources:**
- Rust Book: https://doc.rust-lang.org/book/
- Rust by Example: https://doc.rust-lang.org/rust-by-example/
- Rustonomicon: https://doc.rust-lang.org/nomicon/

**Best Practices:**
```rust
// ALWAYS:
- Handle all Results with ? or explicit match
- Use clippy with -D warnings
- Prefer &str over String for parameters
- Use derive macros for common traits
- Document public APIs with ///

// NEVER:
- Use unwrap() in production code
- Ignore clippy warnings
- Use unsafe without clear justification
```

---

### [GATEWAY:GO] Go

```yaml
identifier: "GATEWAY:GO"
extensions: [".go"]
config_files: ["go.mod", "go.sum", ".golangci.yml"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on Go files:
1. gofmt -w {file}                      # Format
2. go vet {package}                     # Static analysis
3. golangci-lint run {file}             # Comprehensive lint
4. go build {package}                   # Compile check
5. go test {package}                    # Run tests
```

**Validation Sources:**
- Go Docs: https://go.dev/doc/
- Effective Go: https://go.dev/doc/effective_go
- Go Wiki: https://go.dev/wiki/

**Best Practices:**
```go
// ALWAYS:
- Handle all errors explicitly
- Use context for cancellation
- Keep interfaces small
- Use table-driven tests
- Follow standard project layout

// NEVER:
- Ignore returned errors with _
- Use init() without good reason
- Create overly broad interfaces
```

---

### [GATEWAY:JAVA] Java

```yaml
identifier: "GATEWAY:JAVA"
extensions: [".java"]
config_files: ["pom.xml", "build.gradle", "checkstyle.xml"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on Java files:
1. ./gradlew spotlessApply              # Format
2. ./gradlew checkstyleMain             # Style check
3. ./gradlew compileJava                # Compile
4. ./gradlew test --tests {class}       # Run tests
```

**Validation Sources:**
- Java Docs: https://docs.oracle.com/en/java/
- Spring Docs: https://docs.spring.io/
- Effective Java (Bloch)

---

### [GATEWAY:CSHARP] C#

```yaml
identifier: "GATEWAY:CS"
extensions: [".cs", ".csx"]
config_files: ["*.csproj", "*.sln", ".editorconfig"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on C# files:
1. dotnet format                        # Format
2. dotnet build --no-restore            # Compile
3. dotnet test --no-build               # Run tests
```

**Validation Sources:**
- Microsoft Docs: https://learn.microsoft.com/en-us/dotnet/csharp/
- .NET API Browser: https://learn.microsoft.com/en-us/dotnet/api/

---

### [GATEWAY:CPP] C++

```yaml
identifier: "GATEWAY:CPP"
extensions: [".cpp", ".hpp", ".cc", ".hh", ".c", ".h"]
config_files: ["CMakeLists.txt", ".clang-format", ".clang-tidy"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on C++ files:
1. clang-format -i {file}               # Format
2. clang-tidy {file}                    # Lint
3. cmake --build build                  # Compile
4. ctest --test-dir build               # Run tests
```

**Validation Sources:**
- cppreference: https://en.cppreference.com/
- C++ Core Guidelines: https://isocpp.github.io/CppCoreGuidelines/

---

### [GATEWAY:SWIFT] Swift

```yaml
identifier: "GATEWAY:SWIFT"
extensions: [".swift"]
config_files: ["Package.swift", ".swiftlint.yml"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on Swift files:
1. swiftformat {file}                   # Format
2. swiftlint --fix {file}               # Lint & fix
3. swift build                          # Compile
4. swift test                           # Run tests
```

**Validation Sources:**
- Swift Docs: https://www.swift.org/documentation/
- Apple Developer: https://developer.apple.com/documentation/swift

---

### [GATEWAY:REACT] React

```yaml
identifier: "GATEWAY:REACT"
extensions: [".tsx", ".jsx"]
config_files: ["vite.config.ts", "next.config.js", "remix.config.js"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on React files:
1. pnpm exec eslint --fix {file}
2. pnpm exec prettier --write {file}
3. pnpm exec tsc --noEmit
4. pnpm test --related {file}
5. pnpm exec storybook build --smoke-test  # If component
```

**Validation Sources:**
- React Docs: https://react.dev/
- React Patterns: https://reactpatterns.com/

**Best Practices:**
```tsx
// ALWAYS:
- Use functional components with hooks
- Memoize expensive computations (useMemo)
- Memoize callbacks passed to children (useCallback)
- Use React.lazy() for code splitting
- Keep components under 200 lines

// NEVER:
- Mutate state directly
- Use index as key in dynamic lists
- Create new objects/arrays in render
- Nest ternaries more than 2 levels
```

---

### [GATEWAY:TAILWIND] TailwindCSS

```yaml
identifier: "GATEWAY:TW"
extensions: [".css", ".tsx", ".jsx", ".html"]
config_files: ["tailwind.config.js", "tailwind.config.ts"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit with Tailwind:
1. pnpm exec prettier --write {file} --plugin prettier-plugin-tailwindcss
2. Check for consistent class ordering
3. Validate responsive breakpoints
```

**Best Practices:**
```tsx
// ALWAYS:
- Use consistent class ordering (prettier-plugin-tailwindcss)
- Extract repeated patterns to @apply or components
- Use design tokens from theme config
- Mobile-first (sm:, md:, lg:, xl:)

// NEVER:
- Mix inline styles with Tailwind
- Use arbitrary values when token exists
- Duplicate utility combinations
```

---

### [GATEWAY:SQL] SQL/Database

```yaml
identifier: "GATEWAY:SQL"
extensions: [".sql", ".prisma", ".drizzle.ts"]
config_files: ["schema.prisma", "drizzle.config.ts"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on SQL/ORM files:
1. sqlfluff lint {file}                 # Lint SQL
2. sqlfluff fix {file}                  # Fix issues
3. prisma validate                      # Validate schema
4. prisma generate                      # Generate client
5. Run migration dry-run               # Test migration
```

---

### [GATEWAY:DOCKER] Docker/Containers

```yaml
identifier: "GATEWAY:DOCKER"
extensions: ["Dockerfile", ".dockerfile", "docker-compose.yml"]
config_files: ["docker-compose.yml", ".dockerignore"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on Docker files:
1. hadolint {Dockerfile}                # Lint Dockerfile
2. docker compose config                # Validate compose
3. docker build --check {context}       # Dry-run build
```

---

### [GATEWAY:K8S] Kubernetes

```yaml
identifier: "GATEWAY:K8S"
extensions: [".yaml", ".yml"]  # In kubernetes/ or k8s/ directories
config_files: ["kustomization.yaml", "Chart.yaml"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on K8s manifests:
1. kubeval {file}                       # Validate schema
2. kube-linter lint {file}              # Lint
3. helm lint {chart}                    # If Helm chart
4. kubectl diff -f {file}               # Show changes
```

---

### [GATEWAY:TERRAFORM] Terraform/IaC

```yaml
identifier: "GATEWAY:TF"
extensions: [".tf", ".tfvars"]
config_files: ["terraform.tf", "main.tf"]
```

**Post-Tool Actions:**
```bash
# AFTER EVERY Write/Edit on Terraform:
1. terraform fmt {file}                 # Format
2. terraform validate                   # Validate
3. tflint                              # Lint
4. terraform plan                      # Plan changes
```

---

## POST-TOOL-USE PROTOCOL

### Universal Post-Action Matrix

```yaml
AFTER_WRITE:
  - Detect language via GATEWAY identifier
  - Execute language-specific lint+fix
  - Run type checker (if applicable)
  - Run related tests
  - Verify no new issues introduced
  - Update CLAUDE.md if patterns changed

AFTER_EDIT:
  - Same as AFTER_WRITE
  - Plus: Verify edit didn't break imports/references

AFTER_DELETE:
  - Check for orphaned imports
  - Verify no broken references
  - Run full test suite for affected modules

AFTER_RENAME:
  - Update all imports
  - Update all references
  - Run full test suite
```

---

## DEVELOPMENT WORKFLOW

**Always use `bun`, not `npm`.**

```bash
# 1. Make changes

# 2. Typecheck (fast)
bun run typecheck

# 3. Run tests
bun run test -- -t "test name"        # Single suite
bun run test:file -- "glob"           # Specific files

# 4. Lint before committing
bun run lint:file -- "file1.ts"       # Specific files
bun run lint                          # All files

# 5. Before creating PR
bun run lint:claude && bun run test
```

---

## HOOKS CONFIGURATION

### `.claude/settings.json`

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "bun run format || true"
          }
        ]
      }
    ],
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": ".claude/hooks/pre-edit-validate.sh"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": ".claude/hooks/final-validation.sh"
          }
        ]
      }
    ]
  },
  "permissions": {
    "allow": [
      "Read(**)",
      "Write(apps/**)",
      "Write(packages/**)",
      "Write(services/**)",
      "Bash(bun *)",
      "Bash(bun run build:*)",
      "Bash(bun run lint:*)",
      "Bash(bun run test:*)",
      "Bash(bun run typecheck:*)",
      "Bash(pnpm *)",
      "Bash(npm *)",
      "Bash(cargo *)",
      "Bash(go *)",
      "Bash(python *)",
      "Bash(pytest *)",
      "Bash(git *)",
      "Bash(bq query:*)"
    ],
    "deny": [
      "Bash(rm -rf /)",
      "Bash(sudo *)",
      "Write(.env*)"
    ]
  }
}
```

---

## SUBAGENTS LIBRARY

### Directory Structure
```
.claude/
└── agents/
    ├── build-validator.md    # Validates builds pass
    ├── code-architect.md     # Design decisions & architecture
    ├── code-simplifier.md    # Simplifies code after Claude is done
    ├── code-reviewer.md      # Reviews code as staff engineer
    ├── oncall-guide.md       # Oncall procedures & debugging
    ├── verify-app.md         # End-to-end testing instructions
    ├── researcher.md         # Documentation research agent
    ├── fixer.md              # Auto-fix agent for lint/test failures
    ├── security-auditor.md   # Security audit before PR
    └── test-generator.md     # Generates comprehensive tests
```

### Available Subagents

| Agent | Purpose | When to Use |
|-------|---------|-------------|
| `build-validator` | Validates builds pass | After any build-affecting change |
| `code-architect` | Design decisions | Before major changes |
| `code-simplifier` | Simplifies/cleans code | After Claude finishes implementation |
| `code-reviewer` | Reviews as staff engineer | After plan is written |
| `verify-app` | E2E testing | Before PR, after feature complete |
| `oncall-guide` | Troubleshooting | When debugging production issues |
| `researcher` | Searches docs/papers | Before implementing unfamiliar patterns |
| `fixer` | Auto-fixes issues | When lint/test fails |
| `security-auditor` | Security audit | Before PR/merge |
| `test-generator` | Generates tests | After feature complete |

### Parallel Subagent Strategy

```yaml
USAGE_PATTERNS:
  # Throw more compute at problems:
  > "use subagents to explore the codebase"
  > "use 5 subagents in parallel to..."

  # Keep main context clean:
  - Offload individual tasks to subagents
  - Main agent stays focused on orchestration

PARALLEL_TASKS:
  # These can run simultaneously:
  - lint_check
  - type_check
  - test_discovery
  - security_scan
  - explore_codebase (multiple explorers)

SEQUENTIAL_TASKS:
  # These must run in order:
  - validate_syntax
  - run_tests
  - integration_tests
  - e2e_tests
```

---

## SKILLS LIBRARY

### Core Skills

Located in `.claude/skills/`:

```
skills/
├── testing/
│   └── SKILL.md           # Testing patterns & strategies
├── linting/
│   └── SKILL.md           # Linting configuration
├── security/
│   └── SKILL.md           # Security best practices
├── performance/
│   └── SKILL.md           # Performance optimization
├── debugging/
│   └── SKILL.md           # Debugging strategies
├── refactoring/
│   └── SKILL.md           # Refactoring patterns
└── documentation/
    └── SKILL.md           # Documentation standards
```

---

## PROBLEM RESOLUTION PROTOCOL

### When Issues Are Found

```
ISSUE_DETECTED:
  1. STOP current task
  2. DOCUMENT the issue (type, location, severity)
  3. RESEARCH the root cause
  4. FIX immediately
  5. VERIFY the fix
  6. ADD regression test
  7. CONTINUE original task

SEVERITY_LEVELS:
  CRITICAL: Blocks execution → Fix IMMEDIATELY
  HIGH: Breaks functionality → Fix before continue
  MEDIUM: Code smell → Fix now, don't defer
  LOW: Style issue → Fix now via linter
```

### Never-Defer Enforcement

```yaml
FORBIDDEN_PATTERNS:
  - "TODO: fix later"
  - "FIXME: come back to this"
  - "HACK: temporary solution"
  - "// skip for now"
  - "@ts-ignore without explanation"

REQUIRED_PATTERN:
  - Fix in the same commit
  - Document why if complex
  - Add test to prevent regression
```

---

## RESEARCH PROTOCOL

### Before Implementation

```
RESEARCH_STEPS:
  1. IDENTIFY: What technology/pattern is involved?
  2. LOCATE: Find official documentation
  3. VERIFY: Check version compatibility
  4. EXAMPLES: Find 3+ real-world examples
  5. PITFALLS: Search for common issues
  6. VALIDATE: Cross-reference approaches
  7. IMPLEMENT: Use validated approach
```

### Trusted Sources Hierarchy

```yaml
TIER_1_OFFICIAL:
  - Official documentation (react.dev, docs.python.org)
  - Official GitHub repos
  - RFC/PEP documents

TIER_2_AUTHORITATIVE:
  - Respected books (Effective Java, SICP)
  - Core maintainer blogs
  - Official tutorials

TIER_3_COMMUNITY:
  - Stack Overflow (high-vote answers)
  - Respected blogs (Kent C. Dodds, Dan Abramov)
  - Conference talks

AVOID:
  - Random Medium articles (unless verified)
  - Outdated tutorials (check dates)
  - AI-generated content (without verification)
```

---

## CONTEXT ISOLATION

### Monorepo Context Boundaries

```yaml
CONTEXT_LOADING:
  ROOT: /CLAUDE.md
    → Loads: Always (contains global rules)

  APPS: /apps/{app}/CLAUDE.md
    → Loads: When working in that app
    → Contains: App-specific patterns

  PACKAGES: /packages/{pkg}/CLAUDE.md
    → Loads: When importing/editing package
    → Contains: Package API, patterns

  SERVICES: /services/{svc}/CLAUDE.md
    → Loads: When working on service
    → Contains: Service architecture, APIs

  LIBS: /libs/{lang}/CLAUDE.md
    → Loads: When using that language
    → Contains: Language-specific patterns
```

### Lazy Loading Strategy

```
STARTUP_LOAD:
  - /CLAUDE.md (root)
  - Current directory CLAUDE.md
  - Parent directory CLAUDE.md files

ON_DEMAND_LOAD:
  - Child directory CLAUDE.md (when accessing files)
  - Skills (when pattern matches)
  - Subagents (when task matches)
```

---

## QUALITY GATES

### Pre-Commit Checks

```bash
# Automated quality gates
1. All GATEWAY-specific linters pass
2. All type checkers pass
3. All tests pass
4. No security vulnerabilities
5. No TODO/FIXME without ticket reference
6. Documentation updated if public API changed
```

### PR Checklist

```markdown
□ All tests passing
□ Lint/format clean
□ Type check clean
□ Security scan clean
□ No deferred issues
□ Documented if needed
□ Reviewed by AI validator
```

---

## PROACTIVE RESOURCE CREATION

### When to Create New Resources

```yaml
CREATE_SKILL_WHEN:
  - Pattern used 3+ times
  - Complex workflow needs documentation
  - Team convention not captured

CREATE_HOOK_WHEN:
  - Repetitive validation needed
  - Automation can prevent errors
  - Consistency must be enforced

CREATE_SUBAGENT_WHEN:
  - Complex task delegation needed
  - Specialized expertise required
  - Parallel processing beneficial

CREATE_COMMAND_WHEN:
  - Workflow used frequently
  - Multi-step process needs simplification
  - Team productivity improvement
```

---

## VERSION CONTROL INTEGRATION

### Git Hooks

```yaml
PRE_COMMIT:
  - Run all GATEWAY linters
  - Type check
  - Run affected tests

COMMIT_MSG:
  - Validate conventional commits format
  - Check for ticket reference

PRE_PUSH:
  - Full test suite
  - Security scan
  - Build verification
```

### Branch Strategy

```
main          → Production-ready code
develop       → Integration branch
feature/*     → New features
fix/*         → Bug fixes
hotfix/*      → Emergency fixes
claude/*      → AI-assisted development
```

---

## METRICS & MONITORING

### Code Quality Metrics

```yaml
TRACK:
  - Test coverage (target: >80%)
  - Lint violations (target: 0)
  - Type errors (target: 0)
  - Security vulnerabilities (target: 0)
  - Build time trends
  - Test duration trends
```

---

## EMERGENCY PROTOCOLS

### Critical Issue Response

```
CRITICAL_BUG_FOUND:
  1. STOP all current work
  2. CREATE hotfix branch
  3. FIX the issue
  4. ADD regression test
  5. VERIFY in staging
  6. DEPLOY to production
  7. POST-MORTEM documentation

SECURITY_VULNERABILITY:
  1. ASSESS severity
  2. ISOLATE affected components
  3. PATCH immediately
  4. AUDIT related code
  5. UPDATE dependencies
  6. DOCUMENT incident
```

---

## CONTINUOUS IMPROVEMENT

### Learning Loop

```yaml
AFTER_EVERY_SESSION:
  - What patterns emerged?
  - What issues were found?
  - What could be automated?
  - What skills are missing?
  - What documentation needs updating?

UPDATE_CLAUDE_MD_WHEN:
  - New pattern established
  - Common mistake identified
  - New tool/library adopted
  - Process improvement found
```

---

## REFERENCES

- [Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)
- [CLAUDE.md for Large Monorepos](https://github.com/shanraisshan/claude-code-best-practice)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)
- [Python Documentation](https://docs.python.org/3/)
- [Rust Book](https://doc.rust-lang.org/book/)
- [Go Documentation](https://go.dev/doc/)
- [Ruff - Python Linter](https://github.com/astral-sh/ruff)
- [ESLint + Prettier Guide](https://blog.logrocket.com/linting-typescript-eslint-prettier/)

---

*Last Updated: 2026-02-03*
*Version: 1.0.0*
