@echo off
REM This script resets the PostgreSQL password

echo.
echo Resetting PostgreSQL password...
echo.

REM Using psql with -h localhost to force TCP connection
"C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgres -h localhost -c "ALTER USER postgres WITH PASSWORD 'postgres';"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Password reset successful!
    echo Updated password: postgres
    echo.
) else (
    echo.
    echo ❌ Password reset failed
    echo Try using pgAdmin GUI instead:
    echo 1. Open pgAdmin
    echo 2. Right-click on 'postgres' user
    echo 3. Select 'Properties'
    echo 4. Set password to 'postgres'
    echo.
)

pause
