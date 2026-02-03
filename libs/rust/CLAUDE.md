# Rust Libraries Context

> **Package**: libs/rust
> **Type**: Rust Shared Libraries
> **Stack**: Rust 2024 Edition, Clippy, Rustfmt

## Tech Stack

```yaml
rust: "1.75+"
edition: "2024"
linter: clippy
formatter: rustfmt
testing: built-in + proptest
```

## Directory Structure

```
libs/rust/
├── Cargo.toml
├── src/
│   ├── lib.rs           # Library root
│   ├── error.rs         # Error types
│   ├── types.rs         # Common types
│   └── utils/
│       └── mod.rs
└── tests/
    └── integration_tests.rs
```

## Coding Patterns

### Error Handling (Required)
```rust
use thiserror::Error;

#[derive(Error, Debug)]
pub enum AppError {
    #[error("Not found: {0}")]
    NotFound(String),

    #[error("Validation error: {0}")]
    Validation(String),

    #[error("Database error")]
    Database(#[from] sqlx::Error),

    #[error("IO error")]
    Io(#[from] std::io::Error),
}

pub type Result<T> = std::result::Result<T, AppError>;

// Usage - always use ? or explicit match
fn get_user(id: i64) -> Result<User> {
    let user = db.find_user(id)?;
    user.ok_or_else(|| AppError::NotFound(format!("User {id}")))
}
```

### Struct Patterns
```rust
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct User {
    pub id: i64,
    pub email: String,
    pub name: String,
    #[serde(default)]
    pub is_active: bool,
}

impl User {
    pub fn new(email: impl Into<String>, name: impl Into<String>) -> Self {
        Self {
            id: 0,
            email: email.into(),
            name: name.into(),
            is_active: true,
        }
    }
}
```

### Builder Pattern
```rust
#[derive(Default)]
pub struct RequestBuilder {
    url: Option<String>,
    headers: Vec<(String, String)>,
    timeout: Option<Duration>,
}

impl RequestBuilder {
    pub fn url(mut self, url: impl Into<String>) -> Self {
        self.url = Some(url.into());
        self
    }

    pub fn header(mut self, key: impl Into<String>, value: impl Into<String>) -> Self {
        self.headers.push((key.into(), value.into()));
        self
    }

    pub fn build(self) -> Result<Request> {
        let url = self.url.ok_or(AppError::Validation("URL required".into()))?;
        Ok(Request { url, headers: self.headers, timeout: self.timeout })
    }
}
```

## Commands

```bash
# Build
cargo build

# Test
cargo test

# Lint
cargo clippy -- -D warnings

# Format
cargo fmt

# All checks
cargo fmt && cargo clippy -- -D warnings && cargo test
```

## Rules

1. No `unwrap()` in library code
2. Use `?` for error propagation
3. Derive Debug, Clone where sensible
4. Document public API with `///`
5. Use clippy with `-D warnings`
6. No `unsafe` without justification
