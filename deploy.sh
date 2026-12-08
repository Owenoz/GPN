#!/bin/bash

echo "🚀 GPN DIGITAL GENZ - Vercel Deployment Script"
echo "=============================================="
echo ""

# Check if vercel is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Vercel CLI not found. Installing..."
    npm install -g vercel
    echo "✅ Vercel CLI installed"
    echo ""
fi

echo "🔨 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🚀 Deploying to Vercel..."
    echo ""
    vercel --prod
else
    echo "❌ Build failed. Please fix errors and try again."
    exit 1
fi
