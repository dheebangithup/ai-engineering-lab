#!/usr/bin/env bash
set -e

# Determine directory of this script (project root)
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"

# Use virtual environment python directly
if [ -f "$PROJECT_ROOT/.venv/bin/python" ]; then
    PYTHON_BIN="$PROJECT_ROOT/.venv/bin/python"
else
    echo "⚠️ .venv not found, falling back to python3..."
    PYTHON_BIN="python3"
fi

exec "$PYTHON_BIN" main.py "$@"
