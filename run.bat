@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul 2>&1
title SocialOS v11
cd /d "%~dp0"

REM -- Always read .env first --
set "PORT=8000"
REM 기본은 이 컴퓨터에서만. 다른 기기에서 열려면 .env 에 SOCIALOS_HOST=0.0.0.0 과 SOCIALOS_API_TOKEN 을 넣으세요.
set "SOCIALOS_HOST=127.0.0.1"
if exist ".env" (
    for /f "usebackq tokens=1,* delims==" %%A in (".env") do (
        if "%%A"=="ANTHROPIC_API_KEY" set "ANTHROPIC_API_KEY=%%B"
        if "%%A"=="PORT" set "PORT=%%B"
        if "%%A"=="SOCIALOS_HOST" set "SOCIALOS_HOST=%%B"
        if "%%A"=="SOCIALOS_API_TOKEN" set "SOCIALOS_API_TOKEN=%%B"
    )
) else (
    echo  .env not found. Run install.bat first.
    pause & exit /b 1
)

if "!ANTHROPIC_API_KEY!"=="" (
    echo  ERROR: ANTHROPIC_API_KEY not set. Edit .env file.
    pause & exit /b 1
)

REM -- Kill port, start server, open browser --
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":!PORT! " ^| findstr "LISTENING"') do (
    taskkill /PID %%a /F >nul 2>&1
)
timeout /t 1 >nul

echo.
echo  ------------------------------------------
echo   URL : http://localhost:!PORT!
echo   Log : socialos.log
echo   Stop: Ctrl + C
echo  ------------------------------------------
echo.

start /b cmd /c "timeout /t 2 >nul && start http://localhost:!PORT!"

uvicorn server:app --host !SOCIALOS_HOST! --port !PORT!
echo.
echo  Server stopped.
pause
