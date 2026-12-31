@echo off
chcp 65001 >nul
set ASTRO_TELEMETRY_DISABLED=1
echo Starting local preview server (http://localhost:4321) ...
call npm.cmd run dev
pause
