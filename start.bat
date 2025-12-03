@echo off
echo ============================================
echo    FinanceBot - Quick Start
echo ============================================
echo.

echo [1/3] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    pause
    exit
)
echo ✓ Node.js is installed

echo.
echo [2/3] Starting Backend Server...
cd backend
start "FinanceBot Backend" cmd /k "npm run dev"
cd ..

echo.
echo [3/3] Starting Frontend Server...
timeout /t 3 /nobreak >nul
start "FinanceBot Frontend" cmd /k "npm run dev"

echo.
echo ============================================
echo   FinanceBot is starting!
echo ============================================
echo.
echo Frontend will open at: http://localhost:5173
echo Backend running at: http://localhost:5000
echo.
echo IMPORTANT:
echo 1. Make sure MongoDB is running
echo 2. Add your Finnhub API key in backend/.env
echo.
echo Press any key to exit this window...
pause >nul
