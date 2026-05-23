@echo off
title SpendSense - Quick Start
color 0B

echo ============================================
echo    SpendSense - Quick Start
echo ============================================
echo.

:: Start backend server
echo [1/2] Starting backend server...
start "SpendSense Backend" cmd /k "cd backend && node server.js"
timeout /t 2 /nobreak >nul
echo       Backend started in a new window.
echo.

:: Start Expo
echo [2/2] Starting Expo dev server...
echo ============================================
echo.
call npx expo start
