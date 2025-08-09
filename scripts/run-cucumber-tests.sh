#!/bin/bash

# Exit on any error
set -e

echo "🥒 Starting Cucumber tests..."

# Start the dev server for cucumber tests
echo "🚀 Starting dev server for cucumber tests..."
npm run dev &
DEV_SERVER_PID=$!

# Wait for the server to be ready
echo "⏳ Waiting for dev server to be ready..."
npx wait-on http://localhost:5173 --timeout 30000

# Run cucumber tests
echo "🧪 Running cucumber tests..."
if [ "$1" = "headed" ]; then
    echo "Running in headed mode..."
    HEADLESS=false npx cucumber-js tests/features/ --require tests/step-definitions/
elif [ "$1" = "slow" ]; then
    echo "Running with slow motion..."
    SLOWMO=100 npx cucumber-js tests/features/ --require tests/step-definitions/
else
    npx cucumber-js tests/features/ --require tests/step-definitions/
fi

# Kill the dev server
echo "🛑 Stopping dev server..."
kill $DEV_SERVER_PID || true

echo "✅ Cucumber tests completed!"
