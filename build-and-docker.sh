#!/bin/bash
set -euo pipefail

echo "🚀 Building Permit Manager for Docker..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf apps/api/dist apps/web/dist

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Generate Prisma client
echo "🔧 Generating Prisma client..."
cd apps/api
npx prisma generate
cd ../..

# Build the applications
echo "🏗️  Building applications..."
npm run build

# Verify builds
if [ ! -d "apps/api/dist" ]; then
    echo "❌ Error: API build failed - dist directory not found"
    exit 1
fi

if [ ! -d "apps/web/dist" ]; then
    echo "❌ Error: Web build failed - dist directory not found"
    exit 1
fi

echo "✅ Build completed successfully!"

# Build Docker image
echo "🐳 Building Docker image..."
docker build -t permit-manager .

echo "🎉 Docker image built successfully!"
echo ""
echo "To run the application:"
echo "  docker-compose up"
echo ""
echo "Or run individually:"
echo "  docker run -p 8080:8080 -p 3000:3000 permit-manager"
