#!/bin/bash

echo "🚀 Starting Notes App - Full Stack Demo"
echo "========================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Function to cleanup processes
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $SERVER_PID 2>/dev/null
    kill $CLIENT_PID 2>/dev/null
    echo "✅ Cleanup complete"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

echo "📦 Installing server dependencies..."
cd server
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✅ Server dependencies already installed"
fi

echo "🔧 Starting API server on port 3000..."
npm start &
SERVER_PID=$!

echo "⏳ Waiting for server to initialize..."
sleep 5

# Test server connection
echo "🔍 Testing server connection..."
if curl -s http://localhost:3000/health > /dev/null; then
    echo "✅ Server is running and responding"
else
    echo "❌ Server failed to start properly"
    kill $SERVER_PID 2>/dev/null
    exit 1
fi

echo "📦 Installing client dependencies..."
cd ../client/notes-app
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✅ Client dependencies already installed"
fi

echo "🎨 Starting React client on port 3001..."
npm run dev &
CLIENT_PID=$!

echo ""
echo "🎉 Full Stack Notes App is running!"
echo "=================================="
echo "📱 Frontend (React): http://localhost:3001"
echo "🔧 Backend API:      http://localhost:3000"
echo "📊 API Health:       http://localhost:3000/health"
echo "📖 API Docs:         http://localhost:3000/api"
echo ""
echo "🔗 Client and Server are now linked!"
echo "💡 The React app will automatically connect to the API server"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for processes
wait