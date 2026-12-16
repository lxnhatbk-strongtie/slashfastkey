# Build standalone SlashFastKey-Desktop.exe (optional)
# Usage: .\desktop\build-exe.ps1
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

python -c "import PyInstaller" 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Installing PyInstaller..."
  python -m pip install --quiet pyinstaller
}

$iconIco = Join-Path $PSScriptRoot "app-icon.ico"
python -c "from PIL import Image; Image.open(r'$root\icons\icon-128.png').save(r'$iconIco', format='ICO', sizes=[(16,16),(32,32),(48,48),(128,128)])"

Write-Host "Building SlashFastKey-Desktop.exe..."
python -m PyInstaller `
  --noconfirm `
  --clean `
  --windowed `
  --onefile `
  --name "SlashFastKey-Desktop" `
  --icon "$iconIco" `
  --version-file "$PSScriptRoot\version_info.txt" `
  --distpath "$root\dist" `
  --workpath "$PSScriptRoot\build" `
  --specpath "$PSScriptRoot" `
  --add-data "$root\index.html;." `
  --add-data "$root\styles.css;." `
  --add-data "$root\app.js;." `
  --add-data "$root\storage.js;." `
  --add-data "$root\config.js;." `
  --add-data "$root\supabase-lite.js;." `
  --add-data "$root\icons;icons" `
  "$PSScriptRoot\main.py"

Write-Host "Done! Standalone executable: $root\dist\SlashFastKey-Desktop.exe"
