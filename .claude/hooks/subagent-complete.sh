#!/bin/bash
# SubagentStop hook - runs when a subagent completes

# Read subagent info from stdin
INPUT=$(cat)
AGENT_NAME=$(echo "$INPUT" | jq -r '.agentName // "unknown"')
STATUS=$(echo "$INPUT" | jq -r '.status // "unknown"')

echo "Subagent '$AGENT_NAME' completed with status: $STATUS"

# Log subagent completion for tracking
LOG_FILE=".claude/logs/subagent-activity.log"
mkdir -p "$(dirname "$LOG_FILE")"
echo "$(date -Iseconds) | $AGENT_NAME | $STATUS" >> "$LOG_FILE"

exit 0
