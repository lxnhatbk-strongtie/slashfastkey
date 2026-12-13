# SlashFastKey Chrome Web Store / Edge Add-ons Packager
# Usage: .\package-extension.ps1
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$manifestPath = Join-Path $root "manifest.json"
$manifest = Get-Content -Raw -Encoding UTF8 $manifestPath | ConvertFrom-Json
$version = $manifest.version

if ($manifest.description.Length -gt 132) {
  throw "manifest.json description is $($manifest.description.Length) chars (Chrome Web Store max is 132)."
}

$distDir = Join-Path $root "dist"
if (-not (Test-Path $distDir)) {
  New-Item -ItemType Directory -Path $distDir | Out-Null
}

$zipPath = Join-Path $distDir ("slashfastkey-v" + $version + ".zip")
if (Test-Path $zipPath) {
  Remove-Item -Force $zipPath
}

$files = @(
  "manifest.json",
  "index.html",
  "styles.css",
  "config.js",
  "storage.js",
  "supabase-lite.js",
  "app.js",
  "content.js",
  "background.js",
  "icons/icon-16.png",
  "icons/icon-48.png",
  "icons/icon-128.png"
)

$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($rel in $files) {
    $full = Join-Path $root ($rel -replace '/', '\')
    if (-not (Test-Path $full)) {
      throw "Missing required extension file: $rel"
    }
    # Always store POSIX forward slashes inside ZIP for Chrome Web Store compatibility
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip,
      $full,
      $rel,
      [System.IO.Compression.CompressionLevel]::Optimal
    ) | Out-Null
  }
} finally {
  $zip.Dispose()
}

$info = Get-Item $zipPath
Write-Host "Built store package: $($info.FullName) ($([Math]::Round($info.Length / 1024, 1)) KB)"
Write-Host "Manifest version: $version | Description length: $($manifest.description.Length)/132"
