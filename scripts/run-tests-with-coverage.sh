#!/bin/bash

# Exit on any error
set -e

echo "🧪 Starting combined test suite with coverage..."

# Clean previous coverage reports
echo "🧹 Cleaning previous coverage reports..."
rm -rf coverage/
rm -rf .nyc_output/
mkdir -p coverage/unit
mkdir -p coverage/e2e
mkdir -p coverage/combined

# Run unit tests with coverage
echo "🔬 Running unit tests with coverage..."
npx vitest run tests/unit --coverage

# Start the dev server for e2e tests
echo "🚀 Starting dev server for e2e tests..."
npm run dev &
DEV_SERVER_PID=$!

# Wait for the server to be ready
echo "⏳ Waiting for dev server to be ready..."
npx wait-on http://localhost:5173 --timeout 30000

# Run e2e tests with coverage collection
echo "🎭 Running e2e tests..."
npx nyc --silent --no-clean --report-dir coverage/e2e npx playwright test

# Kill the dev server
echo "🛑 Stopping dev server..."
kill $DEV_SERVER_PID || true

# Merge coverage reports
echo "📊 Merging coverage reports..."
npx nyc merge coverage/unit coverage/combined/unit.json
npx nyc merge coverage/e2e coverage/combined/e2e.json

# Generate combined report
echo "📈 Generating combined coverage report..."
npx nyc report --temp-dir coverage/combined --report-dir coverage/combined --reporter=html --reporter=text-summary --reporter=lcov

echo "✅ Combined test suite completed!"
echo "📊 Coverage report available at: coverage/combined/index.html"
