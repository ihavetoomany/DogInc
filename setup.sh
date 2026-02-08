#!/bin/bash

# React Native Starter - Automated Setup Script
# This script sets up the entire project from scratch

set -e  # Exit on error

echo "🚀 React Native Starter - Setup Script"
echo "========================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Are you in the project root?"
    exit 1
fi

echo "📦 Installing dependencies..."
echo ""
npm install

echo ""
echo "✅ Dependencies installed successfully!"
echo ""

echo "🔍 Running type check..."
npm run type-check

echo ""
echo "🎨 Formatting code..."
npm run format

echo ""
echo "📝 Running linter..."
npm run lint

echo ""
echo "✅ Setup complete!"
echo ""
echo "========================================"
echo "🎉 Your React Native starter is ready!"
echo "========================================"
echo ""
echo "Quick commands:"
echo "  npm start          - Start development server"
echo "  npm run ios        - Run on iOS simulator"
echo "  npm run android    - Run on Android emulator"
echo "  npm test          - Run tests"
echo ""
echo "Next steps:"
echo "  1. Read QUICKSTART.md for a 5-minute introduction"
echo "  2. Read VIBECODING.md for development patterns"
echo "  3. Read README.md for complete documentation"
echo ""
echo "Happy coding! 🚀"
echo ""
