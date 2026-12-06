@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul 2>&1
cd /d "%~dp0"
title SocialOS Setup

echo.
echo  ==========================================
echo   SocialOS v11 - Setup
echo  ==========================================
echo.
echo  This installs all required packages.
echo  Run this ONCE before using run.bat
echo.
pause

REM [1/4] Python
echo.
echo  [1/4] Checking Python...
where python >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo  [ERROR] Python not found.
    echo          Download: https://www.python.org/downloads/
    echo          Check "Add Python to PATH" during install!
    pause & exit /b 1
)
python --version
echo  [OK] Python found.

REM [2/4] Node.js
echo.
echo  [2/4] Checking Node.js...
where node >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo  [ERROR] Node.js not found.
    echo          Download: https://nodejs.org/
    pause & exit /b 1
)
node --version
echo  [OK] Node.js found.

REM [3/4] Python packages
echo.
echo  [3/4] Installing Python packages (includes python-dotenv)...
pip install -r requirements.txt
if %ERRORLEVEL% neq 0 (
    echo  [ERROR] pip install failed.
    pause & exit /b 1
)
echo  [OK] Python packages installed.

REM [4/4] TypeScript
echo.
echo  [4/4] Installing TypeScript...
npm install -g typescript
if %ERRORLEVEL% neq 0 (
    echo  [ERROR] npm install failed.
    pause & exit /b 1
)
tsc --version
echo  [OK] TypeScript installed.

REM -- .env setup --
echo.
echo  ==========================================
echo   API Key Setup
echo  ==========================================
echo.

if not exist ".env" (
    copy ".env.example" ".env" >nul
    echo  .env file created from .env.example
) else (
    echo  .env file already exists.
)

echo.
echo  Edit .env and set your ANTHROPIC_API_KEY
echo  Get API key: https://console.anthropic.com
echo.
set /p "OPEN_ENV=  Open .env in Notepad now? (y/n): "
if /i "!OPEN_ENV!"=="y" (
    notepad ".env"
)

echo.
echo  ==========================================
echo   Setup Complete! Run run.bat to start.
echo  ==========================================
echo.

set /p "LAUNCH=  Launch now? (y/n): "
if /i "!LAUNCH!"=="y" (
    call run.bat
)
pause
