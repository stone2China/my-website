@echo off
cd /d "%~dp0"
set "npm_config_cache=%~dp0.npm-cache"
if not exist "node_modules\vite\bin\vite.js" (
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 goto error
)
if not exist "dist\index.html" (
  call npm.cmd run build
  if errorlevel 1 goto error
)
node node_modules\vite\bin\vite.js preview --host 127.0.0.1 --port 4287 --open
if not errorlevel 1 exit /b
:error
pause
