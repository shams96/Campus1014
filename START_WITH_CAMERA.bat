@echo off
echo ========================================
echo    Yollr with Camera Support (HTTPS)
echo ========================================
echo.
echo This will start ngrok for HTTPS access
echo (Required for mobile camera functionality)
echo.
echo Step 1: Starting Yollr server...
echo ========================================
echo.

cd /d "%~dp0"
start "Yollr Server" cmd /k "npm start"

timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo Step 2: Starting ngrok tunnel...
echo ========================================
echo.
echo Once ngrok starts, look for the HTTPS URL:
echo Example: https://abc123.ngrok-free.app
echo.
echo Use that URL on your mobile device!
echo.
echo ========================================
echo.

npx ngrok http 5000
