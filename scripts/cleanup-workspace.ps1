[CmdletBinding(SupportsShouldProcess = $true)]
param(
  [string]$Root = (Split-Path -Parent $PSScriptRoot),
  [string]$BackupDirectory,
  [switch]$RemoveDependencies
)

$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path -LiteralPath $Root).Path
$targets = @(
  (Join-Path $Root '.next'),
  (Join-Path $Root '.pnpm-store'),
  (Join-Path $Root 'tsconfig.tsbuildinfo')
)
if ($RemoveDependencies) {
  $targets += Join-Path $Root 'node_modules'
}

function Get-ItemSizeBytes([string]$Path) {
  if (-not (Test-Path -LiteralPath $Path)) { return 0L }
  $item = Get-Item -LiteralPath $Path -Force
  if (-not $item.PSIsContainer) { return [int64]$item.Length }
  return [int64]((Get-ChildItem -LiteralPath $Path -Recurse -Force -File -ErrorAction SilentlyContinue |
    Measure-Object -Property Length -Sum).Sum)
}

if ($BackupDirectory) {
  $BackupDirectory = [System.IO.Path]::GetFullPath($BackupDirectory)
  New-Item -ItemType Directory -Force -Path $BackupDirectory | Out-Null
}

[int64]$freedBytes = 0
foreach ($target in $targets) {
  if (-not (Test-Path -LiteralPath $target)) {
    Write-Output "SKIP  $target"
    continue
  }

  $size = Get-ItemSizeBytes $target
  $relative = [System.IO.Path]::GetRelativePath($Root, $target)
  if ($BackupDirectory) {
    $backupTarget = Join-Path $BackupDirectory $relative
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $backupTarget) | Out-Null
    Copy-Item -LiteralPath $target -Destination $backupTarget -Recurse -Force
    Write-Output "BACKUP $relative"
  }

  if ($PSCmdlet.ShouldProcess($target, 'Remove reproducible workspace artifact')) {
    Remove-Item -LiteralPath $target -Recurse -Force
    $freedBytes += $size
    Write-Output ('REMOVED {0} ({1:N2} MiB)' -f $relative, ($size / 1MB))
  }
}
Write-Output ('FREED {0:N2} MiB' -f ($freedBytes / 1MB))
