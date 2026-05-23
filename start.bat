@echo off
title SpendSense - Full Startup
color 0A

echo ============================================
echo    SpendSense - Full Clean Startup
echo ============================================
echo.

:: Step 1 — Clean node_modules and lockfile
echo [1/5] Cleaning node_modules and package-lock.json...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /q package-lock.json
echo       Done.
echo.

:: Step 2 — Fresh install
echo [2/5] Running npm install...
call npm install
if %errorlevel% neq 0 (
    echo       ERROR: npm install failed!
    pause
    exit /b 1
)
echo       Done.
echo.

:: Step 3 — Patch expo-asset AssetUris.js (Node v24 URL protocol fix)
echo [3/5] Applying expo-asset patch (URL protocol fix)...
set "TARGET=node_modules\expo\node_modules\expo-asset\build\AssetUris.js"
if exist "%TARGET%" (
    powershell -Command "(Get-Content '%TARGET%' -Raw) -replace 'urlObject\.protocol = nextProtocol;\r?\n\s*// Trim filename.*?\r?\n\s*const directory = urlObject\.pathname\.substring\(0, urlObject\.pathname\.lastIndexOf\(''/'' \+ 1\);\r?\n\s*urlObject\.pathname = directory;\r?\n\s*urlObject\.search = '''';\r?\n\s*urlObject\.hash = '''';\r?\n\s*// The URL spec.*?\r?\n\s*return urlObject\.protocol !== nextProtocol\r?\n\s*\? urlObject\.href\.replace\(urlObject\.protocol, nextProtocol\)\r?\n\s*: urlObject\.href;', '// Trim filename, query parameters, and fragment, if any\n    const directory = urlObject.pathname.substring(0, urlObject.pathname.lastIndexOf(''/'') + 1);\n    // Build the URL string manually to avoid assigning to read-only URL properties\n    const port = urlObject.port ? '':'' + urlObject.port : '''';\n    return nextProtocol + ''//'' + urlObject.hostname + port + directory;') | Set-Content '%TARGET%' -Encoding UTF8"
    echo       Patch applied.
) else (
    echo       WARNING: AssetUris.js not found, skipping patch.
)
echo.

:: Step 4 — Start backend server
echo [4/5] Starting backend server...
start "SpendSense Backend" cmd /k "cd backend && node server.js"
timeout /t 2 /nobreak >nul
echo       Backend started in a new window.
echo.

:: Step 5 — Start Expo
echo [5/5] Starting Expo dev server...
echo ============================================
echo    All systems go! Expo starting below...
echo ============================================
echo.
call npx expo start --clear
