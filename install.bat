@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul 2>&1
title SocialOS v11 - Auto Installer
cd /d "%~dp0"

cls
echo.
echo  ============================================================
echo   SocialOS v11 - One-Click Auto Installer
echo  ============================================================
echo.
echo  This script will do EVERYTHING automatically:
echo    1. Check Python and Node.js
echo    2. Install all Python packages
echo    3. Install TypeScript compiler
echo    4. Create .env file (if missing)
echo    5. Kill any conflicting processes on the port
echo    6. Start the server
echo    7. Open browser automatically
echo.
pause
cls

REM =========================================================
REM STEP 1: Check Python
REM =========================================================
echo [1/7] Checking Python...
where python >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo.
    echo  ERROR: Python not found.
    echo  Download: https://www.python.org/downloads/
    echo  Make sure to check 'Add Python to PATH'
    echo.
    start https://www.python.org/downloads/
    pause & exit /b 1
)
for /f "tokens=*" %%v in ('python --version 2^>^&1') do set PYVER=%%v
echo  OK: !PYVER!

REM =========================================================
REM STEP 2: Check Node.js (optional, only needed for recompile)
REM =========================================================
echo [2/7] Checking Node.js...
where node >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo  WARN: Node.js not found. TypeScript recompile unavailable.
    echo        (OK if static\app.js already exists)
    set NODEAVAIL=0
) else (
    for /f "tokens=*" %%v in ('node --version 2^>^&1') do set NODEVER=%%v
    echo  OK: Node.js !NODEVER!
    set NODEAVAIL=1
)

REM =========================================================
REM STEP 3: Install Python packages
REM =========================================================
echo [3/7] Installing Python packages...
python -m pip install --upgrade pip >nul 2>&1
pip install fastapi uvicorn anthropic python-multipart python-dotenv -q
if %ERRORLEVEL% neq 0 (
    echo  ERROR: pip install failed.
    pause & exit /b 1
)
echo  OK: All Python packages installed.

REM =========================================================
REM STEP 4: Install TypeScript (if Node available)
REM =========================================================
echo [4/7] Checking TypeScript...
if "!NODEAVAIL!"=="1" (
    where tsc >nul 2>&1
    if %ERRORLEVEL% neq 0 (
        echo  Installing TypeScript...
        npm install -g typescript >nul 2>&1
    )
    for /f "tokens=*" %%v in ('tsc --version 2^>^&1') do set TSCVER=%%v
    echo  OK: !TSCVER!
) else (
    echo  SKIP: Node.js not available.
)

REM =========================================================
REM STEP 5: Setup .env
REM =========================================================
echo [5/7] Setting up .env...
set "PORT=8000"
if exist ".env" (
    for /f "usebackq tokens=1,* delims==" %%A in (".env") do (
        if "%%A"=="ANTHROPIC_API_KEY" set "ANTHROPIC_API_KEY=%%B"
        if "%%A"=="PORT" set "PORT=%%B"
    )
    echo  OK: .env loaded  ^(PORT=!PORT!^)
) else (
    if exist ".env.example" (
        copy ".env.example" ".env" >nul
        echo  Created .env from .env.example
    ) else (
        echo  ANTHROPIC_API_KEY=> .env
        echo  PORT=8000>> .env
    )
    echo.
    echo  !! .env file has been created.
    echo  !! Please enter your Anthropic API key:
    echo  !! Get it at: https://console.anthropic.com
    echo.
    set /p "ANTHROPIC_API_KEY=  API Key (sk-ant-...): "
    if "!ANTHROPIC_API_KEY!"=="" (
        echo  ERROR: API key required.
        pause & exit /b 1
    )
    REM Write key to .env
    > .env echo ANTHROPIC_API_KEY=!ANTHROPIC_API_KEY!
    >> .env echo PORT=!PORT!
    echo  OK: API key saved to .env
)

if "!ANTHROPIC_API_KEY!"=="" (
    echo  ERROR: ANTHROPIC_API_KEY not set in .env
    echo  Please edit .env and add your API key.
    notepad .env
    pause & exit /b 1
)
echo  OK: API key ready.
echo  OK: PORT = !PORT!

REM =========================================================
REM STEP 6: Static folder and compile
REM =========================================================
echo [6/7] Preparing static files...
if not exist "static" md static
if exist "index.html"  if not exist "static\index.html"  move "index.html"  "static\" >nul
if exist "app.js"      if not exist "static\app.js"      move "app.js"      "static\" >nul
if exist "app.ts"      if not exist "static\app.ts"      move "app.ts"      "static\" >nul
if exist "styles.css"  if not exist "static\styles.css"  move "styles.css"  "static\" >nul

if not exist "static\index.html" (
    echo  ERROR: static\index.html not found.
    pause & exit /b 1
)

if exist "static\app.js" (
    echo  OK: app.js found, skipping compile.
) else (
    if "!NODEAVAIL!"=="1" (
        echo  Compiling TypeScript...
        tsc
        if %ERRORLEVEL% neq 0 (
            echo  ERROR: TypeScript compile failed.
            pause & exit /b 1
        )
        echo  OK: TypeScript compiled.
    ) else (
        echo  ERROR: app.js missing and Node.js not available.
        pause & exit /b 1
    )
)

REM =========================================================
REM STEP 7: Kill port, start server, open browser
REM =========================================================
echo [7/7] Starting server on port !PORT!...
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":!PORT! " ^| findstr "LISTENING"') do (
    echo  Killing PID %%a on port !PORT!...
    taskkill /PID %%a /F >nul 2>&1
)
timeout /t 1 >nul

echo.
echo  ============================================================
echo   SocialOS is starting!
echo   URL : http://localhost:!PORT!
echo   Log : socialos.log
echo   Stop: Ctrl + C
echo  ============================================================
echo.

REM Open browser after 2 seconds
start /b cmd /c "timeout /t 2 >nul && start http://localhost:!PORT!"

uvicorn server:app --host 0.0.0.0 --port !PORT!
echo.
echo  Server stopped.
pause
