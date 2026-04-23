@echo off
setlocal

set "PROJECT_ROOT=%~dp0"
cd /d "%PROJECT_ROOT%"

echo World of Gourmet - lokaler Start
echo.

where node >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files\nodejs\node.exe" (
    set "PATH=C:\Program Files\nodejs;%PATH%"
  ) else (
    echo Node.js wurde nicht gefunden.
    echo Bitte Node.js 20 LTS installieren und das Terminal danach neu oeffnen:
    echo https://nodejs.org/
    goto fail
  )
)

where npm >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files\nodejs\npm.cmd" (
    set "PATH=C:\Program Files\nodejs;%PATH%"
  ) else (
    echo npm wurde nicht gefunden.
    echo Bitte sicherstellen, dass npm mit Node.js installiert und im PATH erreichbar ist.
    goto fail
  )
)

echo Node:
node --version
echo npm:
call npm --version
echo.

if not exist node_modules (
  echo Installiere Abhaengigkeiten...
  call npm install
  if errorlevel 1 goto fail
)

echo Starte Next.js unter http://127.0.0.1:3000
call npm run dev:local
echo.
echo Der Dev-Server wurde beendet.
pause
exit /b 0

:fail
echo.
echo Start fehlgeschlagen. Diese Meldung bitte stehen lassen oder kopieren.
pause
exit /b 1
