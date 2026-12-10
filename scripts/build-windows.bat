@echo off
echo ============================================
echo   Compilando StickStudio para Windows (.exe)
echo ============================================
cd /d "%~dp0.."
npm install
npm run build:win
pause
