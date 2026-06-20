#!/bin/bash

# Activity 11: Debugging Challenge A - Setup Script
# This script prepares your development environment

echo "🚀 Setting up Activity 11: Debugging Challenge A..."
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    echo "📦 Please install Node.js from https://nodejs.org/"
    echo "💡 Alternative: You can open index.html directly in your browser without npm"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if installation was successful
if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Setup complete!"
    echo ""
    echo "🎯 Next steps:"
    echo "   1. Run 'npm start' to launch the dev server"
    echo "   2. Open http://localhost:8080 in your browser"
    echo "   3. Complete all 6 debugging challenges!"
    echo ""
    echo "📝 Alternative: Open index.html directly in your browser (no live reload)"
    echo ""
    echo "📚 Activity Goal: Master fundamental JavaScript through debugging exercises"
    echo "⏱️  Estimated time: 90 minutes"
    echo ""
    echo "🔍 Challenges include:"
    echo "   - Challenge 1: Hello Messages and Greeting System"
    echo "   - Challenge 2: Introduction App with Variable Reassignment"
    echo "   - Challenge 3: Calculator with Addition and Multiplication"
    echo "   - Challenge 4: Grade Calculator with Conditional Logic"
    echo "   - Challenge 5: For Loop with Multiplication"
    echo "   - Challenge 6: Function with Parameter and Calculation"
else
    echo ""
    echo "❌ Installation failed. Please check the error messages above."
    echo "💡 You can still open index.html directly in your browser"
fi
