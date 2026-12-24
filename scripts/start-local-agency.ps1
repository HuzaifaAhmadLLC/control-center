$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$node = Join-Path $env:ProgramFiles 'nodejs\node.exe'
if (-not (Test-Path -LiteralPath $node)) {
  $nodeCommand = Get-Command node.exe -ErrorAction Stop
  $node = $nodeCommand.Source
}
$nextCli = Join-Path $root 'node_modules\next\dist\bin\next'
$workerScript = Join-Path $root 'scripts\opencode-worker.mjs'
$localDir = Join-Path $env:LOCALAPPDATA 'ControlCenter\growthforge-runtime'
$stateFile = Join-Path $localDir 'processes.json'
$webLog = Join-Path $localDir 'web.log'
$workerLog = Join-Path $localDir 'worker.log'
$webError = Join-Path $localDir 'web-error.log'
$workerError = Join-Path $localDir 'worker-error.log'

if (-not (Test-Path -LiteralPath $nextCli)) {
  throw "Next.js build not found. Run npm run build from $root first."
}
New-Item -ItemType Directory -Path $localDir -Force | Out-Null

$webProcess = $null
$listener = Get-NetTCPConnection -LocalPort 3010 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
if ($listener) {
  $existing = Get-CimInstance Win32_Process -Filter "ProcessId = $($listener.OwningProcess)" -ErrorAction SilentlyContinue
  if ($existing -and $existing.CommandLine -like "*$nextCli*") {
    $webProcess = @{ Id = [int]$existing.ProcessId }
  } else {
    throw "Port 3010 is already used by PID $($listener.OwningProcess). Stop that app or change the Control Center port before starting GrowthForge automation."
  }
} else {
  $webArgs = "`"$nextCli`" start -p 3010"
  $webProcess = Start-Process -FilePath $node -ArgumentList $webArgs -WorkingDirectory $root -WindowStyle Hidden -PassThru -RedirectStandardOutput $webLog -RedirectStandardError $webError
}

$ready = $false
for ($attempt = 0; $attempt -lt 30; $attempt++) {
  try {
    $response = Invoke-WebRequest -Uri 'http://127.0.0.1:3010/api/worker' -UseBasicParsing -TimeoutSec 2
    if ($response.StatusCode -eq 200) {
      $ready = $true
      break
    }
  } catch {
    Start-Sleep -Milliseconds 500
  }
}
if (-not $ready) {
  throw "Control Center did not become ready on http://127.0.0.1:3010. Check $webError."
}

$workerProcess = Get-CimInstance Win32_Process -ErrorAction SilentlyContinue |
  Where-Object { $_.Name -eq 'node.exe' -and $_.CommandLine -like "*$workerScript*" -and $_.CommandLine -notmatch '(?:^|\s)--once(?:\s|$)' } |
  Select-Object -First 1
if (-not $workerProcess) {
  $workerArgs = "`"$workerScript`""
  $workerProcess = Start-Process -FilePath $node -ArgumentList $workerArgs -WorkingDirectory $root -WindowStyle Hidden -PassThru -RedirectStandardOutput $workerLog -RedirectStandardError $workerError
  $workerProcess = @{ Id = $workerProcess.Id }
} else {
  $workerProcess = @{ Id = [int]$workerProcess.ProcessId }
}

$state = [ordered]@{
  root = $root
  webPid = [int]$webProcess.Id
  workerPid = [int]$workerProcess.Id
  startedAt = (Get-Date).ToUniversalTime().ToString('o')
}
$state | ConvertTo-Json | Set-Content -LiteralPath $stateFile -Encoding utf8
Start-Sleep -Seconds 2
try {
  $status = Invoke-RestMethod -Uri 'http://127.0.0.1:3010/api/worker' -TimeoutSec 5
  "Local Control Center: http://127.0.0.1:3010"
  Write-Output ('OpenCode worker: {0} - {1}' -f $status.state, $status.currentStep)
  "Stop both with: npm run agency:stop"
  "Logs: $localDir"
} catch {
  Write-Output ('Control Center started; worker status is still starting. Check {0}' -f $workerError)
}
