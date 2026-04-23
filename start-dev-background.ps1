$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$nodePath = "C:\Program Files\nodejs"

if (Test-Path "$nodePath\node.exe") {
  $env:Path = "$nodePath;" + $env:Path
}

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Host "npm wurde nicht gefunden. Bitte Node.js installieren oder ein neues Terminal oeffnen." -ForegroundColor Red
  exit 1
}

$logPath = Join-Path $projectRoot "dev-server.log"
$command = "cd /d `"$projectRoot`" && set PATH=$nodePath;%PATH%&& npm run dev:local > `"$logPath`" 2>&1"

Start-Process -FilePath "cmd.exe" -ArgumentList "/c", $command -WindowStyle Minimized

Write-Host "Dev-Server startet im Hintergrund." -ForegroundColor Green
Write-Host "URL: http://127.0.0.1:3000"
Write-Host "Log: $logPath"
