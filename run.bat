@echo off
title Rishi Portfolio
cd /d "%~dp0"
echo.
echo   Starting your portfolio...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\server.ps1" %*
if errorlevel 1 (
  echo.
  echo   The site could not start. Read the message above.
  pause
)
