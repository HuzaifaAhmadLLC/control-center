$ErrorActionPreference = 'Stop'
$stateFile = Join-Path $env:LOCALAPPDATA 'ControlCenter\growthforge-runtime\processes.json'
if (-not (Test-Path -LiteralPath $stateFile)) {
  Write-Output 'No GrowthForge local runtime state was found.'
  exit 0
}

$state = Get-Content -LiteralPath $stateFile -Raw | ConvertFrom-Json
$targets = @(
  @{ Id = [int]$state.workerPid; Marker = 'scripts\opencode-worker.mjs'; Label = 'OpenCode worker' },
  @{ Id = [int]$state.webPid; Marker = 'node_modules\next\dist\bin\next'; Label = 'Control Center server' }
)
foreach ($target in $targets) {
  $process = Get-CimInstance Win32_Process -Filter "ProcessId = $($target.Id)" -ErrorAction SilentlyContinue
  if (-not $process) {
    "$($target.Label) already stopped."
    continue
  }
  if ($process.Name -ne 'node.exe' -or $process.CommandLine -notlike "*$($target.Marker)*") {
    "Skipped PID $($target.Id): it no longer matches the expected $($target.Label) command."
    continue
  }
  Stop-Process -Id $target.Id -ErrorAction SilentlyContinue
  "Stopped $($target.Label) (PID $($target.Id))."
}
Remove-Item -LiteralPath $stateFile -Force
