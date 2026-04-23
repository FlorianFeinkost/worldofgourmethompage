$ErrorActionPreference = "Stop"

Write-Host "World of Gourmet - lokaler Start" -ForegroundColor Cyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  if (Test-Path "C:\Program Files\nodejs\node.exe") {
    $env:Path = "C:\Program Files\nodejs;" + $env:Path
  } else {
    Write-Host ""
    Write-Host "Node.js wurde nicht gefunden." -ForegroundColor Red
    Write-Host "Bitte Node.js 20 LTS installieren und PowerShell danach neu oeffnen:"
    Write-Host "https://nodejs.org/"
    exit 1
  }
}

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  if (Test-Path "C:\Program Files\nodejs\npm.cmd") {
    $env:Path = "C:\Program Files\nodejs;" + $env:Path
  } else {
    Write-Host ""
    Write-Host "npm wurde nicht gefunden." -ForegroundColor Red
    Write-Host "Bitte sicherstellen, dass npm mit Node.js installiert und im PATH erreichbar ist."
    exit 1
  }
}

Write-Host ""
Write-Host "Node:" -NoNewline
node --version
Write-Host "npm: " -NoNewline
npm --version

if (-not (Test-Path "node_modules")) {
  Write-Host ""
  Write-Host "Installiere Abhaengigkeiten..."
  npm install
}

Write-Host ""
Write-Host "Starte Next.js unter http://127.0.0.1:3000" -ForegroundColor Green
npm run dev:local
