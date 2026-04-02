#!/bin/bash
# Quick start script for Campaign Management API

echo "🚀 Campaign Management API - Quick Start"
echo "========================================"
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed"
    echo "Please install PostgreSQL from https://www.postgresql.org/download/"
    exit 1
fi

echo "✅ PostgreSQL found"
echo ""

# Create database
echo "📦 Creating database..."
psql -U postgres -c "CREATE DATABASE campaigns_db;" 2>/dev/null || echo "⚠️  Database might already exist"
echo ""

# Run migrations
echo "🔄 Running database migrations..."
npm run migrate:up
echo ""

# Start the server
echo "🎉 Starting server..."
npm run dev
