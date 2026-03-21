$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$backendPath = Join-Path $projectRoot "backend"
$viteEntry = Join-Path $projectRoot "node_modules\vite\bin\vite.js"

$backendCommand = "Set-Location -LiteralPath '$backendPath'; python app.py"
$frontendCommand = "Set-Location -LiteralPath '$projectRoot'; node '$viteEntry'"

Start-Process powershell -ArgumentList @(
  "-NoExit",
  "-Command",
  $backendCommand
)

Start-Sleep -Seconds 2

Start-Process powershell -ArgumentList @(
  "-NoExit",
  "-Command",
  $frontendCommand
)

Write-Host "Backend started in a new window: http://127.0.0.1:5000"
Write-Host "Frontend started in a new window. Open the Vite URL shown there, usually: http://localhost:5173"
