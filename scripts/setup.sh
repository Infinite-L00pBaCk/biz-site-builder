#!/bin/bash
set -e

echo "🔍 Checking environment..."

NODE_VERSION=$(node --version 2>/dev/null | sed 's/v//' | cut -d. -f1)
if [ -z "$NODE_VERSION" ] || [ "$NODE_VERSION" -lt 18 ]; then
  echo "❌ Node.js 18+ required. Install from https://nodejs.org"
  exit 1
fi
echo "✅ Node.js $(node --version)"

if [ -z "$VERCEL_TOKEN" ]; then
  echo ""
  echo "❌ VERCEL_TOKEN not set."
  echo ""
  echo "To fix:"
  echo "  1. Go to https://vercel.com/account/tokens"
  echo "  2. Create a new token (name it 'biz-site-builder')"
  echo "  3. Run: export VERCEL_TOKEN=\"your_token_here\""
  echo "  4. Add that line to ~/.zshrc so it persists"
  echo ""
  exit 1
fi
echo "✅ VERCEL_TOKEN found"

echo "📦 Installing script dependencies..."
cd "$(dirname "$0")"
npm install --silent

echo "🌐 Installing Playwright browser (first time only, ~100MB)..."
npx playwright install chromium --with-deps 2>/dev/null || npx playwright install chromium

echo ""
echo "✅ Setup complete. Ready to build sites."
echo "   Scrape:  node scripts/scrape-maps.mjs <google-maps-url>"
echo "   Deploy:  node scripts/deploy-to-vercel.mjs <directory> <project-name>"
