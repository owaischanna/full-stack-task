@echo off
REM Quick start script for Campaign Management API on Windows

echo.
echo ========================================
echo Campaign Management API - Quick Start
echo ========================================
echo.

REM Check if PostgreSQL is installed
where psql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ PostgreSQL is not found in PATH
    echo Please install PostgreSQL from https://www.postgresql.org/download/
    echo And make sure to add it to your system PATH
    pause
    exit /b 1
)

echo ✅ PostgreSQL found
echo.

REM Create database
echo 📦 Creating database...
psql -U postgres -c "CREATE DATABASE campaigns_db;" 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Database might already exist or PostgreSQL credentials are wrong
    echo Make sure to configure .env with correct DB_USER and DB_PASSWORD
)
echo.

REM Run migrations
echo 🔄 Running database migrations...
call npm run migrate:up
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Migration failed
    echo Check your database connection settings in .env
    pause
    exit /b 1
)
echo.

REM Start the server
echo 🎉 Starting server...
call npm run dev
pause
