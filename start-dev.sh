#!/bin/bash

echo "🚀 Starting Template Application Development Servers"
echo "=================================================="

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  Warning: MongoDB doesn't appear to be running."
    echo "   Please start MongoDB before running the application."
    echo "   You can start it with: sudo systemctl start mongod"
    echo ""
fi

# Check if .env file exists in backend
if [ ! -f "backend/.env" ]; then
    echo "📝 Creating .env file from template..."
    cp backend/env.example backend/.env
    echo "   Please update backend/.env with your configuration"
    echo ""
fi

echo "🔧 Installing dependencies..."
npm run install:all

echo ""
echo "🌐 Starting development servers..."
echo "   Backend: http://localhost:3000"
echo "   Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

npm run dev
