# Python Libraries Context

> **Package**: libs/python
> **Type**: Python Shared Libraries
> **Stack**: Python 3.11+, Ruff, MyPy

## Tech Stack

```yaml
python: ">=3.11"
linter: ruff
formatter: ruff format
type_checker: mypy
testing: pytest
package_manager: uv / poetry / pip
```

## Directory Structure

```
libs/python/
├── src/
│   └── {package_name}/
│       ├── __init__.py
│       ├── core/
│       ├── utils/
│       └── types.py
├── tests/
│   ├── __init__.py
│   └── test_*.py
├── pyproject.toml
└── CLAUDE.md
```

## Coding Patterns

### Type Hints (Required)
```python
from typing import TypeVar, Generic
from dataclasses import dataclass

T = TypeVar('T')

@dataclass
class Result(Generic[T]):
    value: T | None
    error: str | None

    @property
    def is_ok(self) -> bool:
        return self.error is None

def process_data(items: list[str]) -> Result[dict[str, int]]:
    try:
        result = {item: len(item) for item in items}
        return Result(value=result, error=None)
    except Exception as e:
        return Result(value=None, error=str(e))
```

### Dataclasses / Pydantic
```python
from pydantic import BaseModel, EmailStr

class User(BaseModel):
    id: int
    email: EmailStr
    name: str
    is_active: bool = True

    class Config:
        frozen = True
```

### Error Handling
```python
class DomainError(Exception):
    """Base class for domain errors."""
    pass

class NotFoundError(DomainError):
    """Resource not found."""
    pass

class ValidationError(DomainError):
    """Validation failed."""
    pass

# Usage
def get_user(user_id: int) -> User:
    user = db.get(user_id)
    if user is None:
        raise NotFoundError(f"User {user_id} not found")
    return user
```

## Commands

```bash
# Install dependencies
uv sync
# or
poetry install

# Run tests
pytest
pytest -v --cov

# Lint
ruff check --fix .
ruff format .

# Type check
mypy .
```

## Rules

1. Type hints on all functions
2. Docstrings on public functions
3. Use dataclasses or Pydantic
4. No mutable default arguments
5. Handle exceptions explicitly
6. Use pathlib for file paths
