@echo off
setlocal

set "PROJECT_ROOT=%~dp0"
set "NODE_PATH=C:\Program Files\nodejs"

if exist "%NODE_PATH%\node.exe" (
  set "PATH=%NODE_PATH%;%PATH%"
)

where npm >nul 2>nul
if errorlevel 1 (
  echo npm wurde nicht gefunden. Bitte Node.js installieren oder ein neues Terminal oeffnen.
  exit /b 1
)

echo Dev-Server startet im Hintergrund.
echo URL: http://127.0.0.1:3000
echo Log: %PROJECT_ROOT%dev-server.log

start "World of Gourmet Dev Server" /min cmd /c "pushd "%PROJECT_ROOT%" && npm run dev:local > dev-server.log 2>&1"
