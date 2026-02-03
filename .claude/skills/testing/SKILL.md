# Testing Skill

## When to Apply
- When writing new features
- When fixing bugs
- When refactoring code

## Testing Pyramid

```
        /\
       /  \     E2E Tests (few)
      /----\
     /      \   Integration Tests (some)
    /--------\
   /          \ Unit Tests (many)
  /------------\
```

## Test Patterns by Language

### TypeScript/JavaScript
```typescript
// Use describe/it blocks
describe('FeatureName', () => {
  it('should do expected behavior', () => {
    // Arrange
    const input = createTestInput();

    // Act
    const result = featureFunction(input);

    // Assert
    expect(result).toEqual(expectedOutput);
  });
});

// Test edge cases
it('should handle empty input', () => {});
it('should handle null/undefined', () => {});
it('should handle maximum values', () => {});
```

### Python
```python
# Use pytest
def test_feature_happy_path():
    # Arrange
    input_data = create_test_input()

    # Act
    result = feature_function(input_data)

    # Assert
    assert result == expected_output

# Use fixtures
@pytest.fixture
def sample_data():
    return {"key": "value"}

# Parametrize tests
@pytest.mark.parametrize("input,expected", [
    (1, 2),
    (2, 4),
])
def test_double(input, expected):
    assert double(input) == expected
```

### Rust
```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_feature() {
        // Arrange
        let input = create_test_input();

        // Act
        let result = feature_function(input);

        // Assert
        assert_eq!(result, expected);
    }
}
```

## Test Commands

```bash
# Run all tests
bun run test
pnpm test
pytest
cargo test
go test ./...

# Run specific test
bun run test -- -t "test name"
pytest -k "test_name"
cargo test test_name
go test -run TestName

# Run with coverage
bun run test --coverage
pytest --cov
cargo tarpaulin
go test -cover
```

## Rules

1. Every bug fix needs a regression test
2. Test behavior, not implementation
3. Use meaningful test names
4. Keep tests fast (<100ms per unit test)
5. No test should depend on another test
