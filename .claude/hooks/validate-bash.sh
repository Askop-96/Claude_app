#!/bin/bash
# Pre-hook for Bash tool - validates commands before execution

# Read command from stdin (Claude passes JSON)
COMMAND=$(cat | jq -r '.command // empty')

# Dangerous patterns to block
DANGEROUS_PATTERNS=(
    "rm -rf /"
    "rm -rf /*"
    ":(){ :|:& };:"
    "> /dev/sda"
    "mkfs."
    "dd if=/dev/zero of=/dev"
    "chmod -R 777 /"
    "curl.*|.*bash"
    "wget.*|.*bash"
)

for pattern in "${DANGEROUS_PATTERNS[@]}"; do
    if [[ "$COMMAND" == *"$pattern"* ]]; then
        echo "BLOCKED: Dangerous command pattern detected: $pattern"
        exit 1
    fi
done

# Check for sudo (warn but allow)
if [[ "$COMMAND" == *"sudo"* ]]; then
    echo "WARNING: Command uses sudo - ensure this is intentional"
fi

# Allow command to proceed
exit 0
