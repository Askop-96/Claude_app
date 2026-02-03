# Go Libraries Context

> **Package**: libs/go
> **Type**: Go Shared Libraries
> **Stack**: Go 1.22+, golangci-lint

## Tech Stack

```yaml
go: ">=1.22"
linter: golangci-lint
testing: built-in + testify
```

## Directory Structure

```
libs/go/
├── go.mod
├── go.sum
├── pkg/
│   ├── errors/
│   │   └── errors.go
│   ├── utils/
│   │   └── utils.go
│   └── types/
│       └── types.go
├── internal/
│   └── (private packages)
└── tests/
```

## Coding Patterns

### Error Handling (Required)
```go
package errors

import (
    "errors"
    "fmt"
)

var (
    ErrNotFound    = errors.New("not found")
    ErrValidation  = errors.New("validation error")
    ErrUnauthorized = errors.New("unauthorized")
)

func Wrap(err error, msg string) error {
    return fmt.Errorf("%s: %w", msg, err)
}

// Usage
func GetUser(id int64) (*User, error) {
    user, err := db.FindUser(id)
    if err != nil {
        return nil, Wrap(err, "failed to get user")
    }
    if user == nil {
        return nil, fmt.Errorf("user %d: %w", id, ErrNotFound)
    }
    return user, nil
}
```

### Struct Patterns
```go
type User struct {
    ID       int64  `json:"id"`
    Email    string `json:"email"`
    Name     string `json:"name"`
    IsActive bool   `json:"is_active"`
}

func NewUser(email, name string) *User {
    return &User{
        Email:    email,
        Name:     name,
        IsActive: true,
    }
}
```

### Interface Pattern
```go
// Keep interfaces small
type Reader interface {
    Read(ctx context.Context, id int64) (*Entity, error)
}

type Writer interface {
    Write(ctx context.Context, entity *Entity) error
}

type ReadWriter interface {
    Reader
    Writer
}
```

### Context Usage
```go
func ProcessRequest(ctx context.Context, req *Request) (*Response, error) {
    // Always check context
    select {
    case <-ctx.Done():
        return nil, ctx.Err()
    default:
    }

    // Use context for cancellation and timeouts
    ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
    defer cancel()

    return doProcess(ctx, req)
}
```

## Commands

```bash
# Build
go build ./...

# Test
go test ./...
go test -v -cover ./...

# Lint
golangci-lint run

# Format
gofmt -w .

# Vet
go vet ./...
```

## Rules

1. Always handle errors explicitly
2. Use context for cancellation
3. Keep interfaces small (1-3 methods)
4. Use table-driven tests
5. No `_` for ignored errors
6. Follow standard project layout
