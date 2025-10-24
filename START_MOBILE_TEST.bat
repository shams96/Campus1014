@echo off
echo ========================================
echo    Yollr Mobile Testing Server
echo ========================================
echo.
echo Starting server on port 5000...
echo.
echo Access on mobile device:
echo http://192.168.1.252:5000
echo.
echo Make sure:
echo - Mobile device is on same WiFi network
echo - Windows Firewall allows Node.js
echo.
echo Press Ctrl+C to stop server
echo ========================================
echo.

cd /d "%~dp0"
npm start
