# make-release.ps1 - builds the folder (and zip) that you copy to the company server.
# It takes the latest code AND your saved website content/pictures from GitHub, checks the program,
# compiles it for Windows and Linux, and puts everything in one folder.
param(
  [string]$Out = "$env:USERPROFILE\topform-release"
)
$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
Set-Location $repo

function Step($n, $text) { Write-Host ""; Write-Host "[$n/7] $text" -ForegroundColor Cyan }
function Need($cmd, $fix) {
  if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
    throw "'$cmd' is not installed on this computer.`nInstall it with this command, then close PowerShell, open it again and re-run:`n    $fix"
  }
}
function Check($what) { if ($LASTEXITCODE -ne 0) { throw "$what failed (see the messages above). Nothing was deployed." } }

try {
  Need git "winget install --id Git.Git -e"
  Need go  "winget install --id GoLang.Go -e"

  Step 1 "Getting the latest code and your saved content from GitHub"
  git pull --rebase origin main
  Check "Getting the latest files from GitHub"

  Step 2 "Checking the program for problems"
  go vet ./...
  Check "The program check"

  Step 3 "Preparing the release folder: $Out"
  if (Test-Path $Out) { Remove-Item $Out -Recurse -Force }
  New-Item -ItemType Directory -Path $Out | Out-Null

  Step 4 "Compiling the website program (Windows and Linux versions)"
  $env:CGO_ENABLED = "0"
  $env:GOOS = "windows"; $env:GOARCH = "amd64"
  go build -o "$Out\app.exe" .
  Check "Building the Windows version"
  $env:GOOS = "linux"; $env:GOARCH = "amd64"
  go build -o "$Out\app" .
  Check "Building the Linux version"
  Remove-Item Env:GOOS -ErrorAction SilentlyContinue
  Remove-Item Env:GOARCH -ErrorAction SilentlyContinue

  Step 5 "Adding your website content and pictures (the data folder from GitHub)"
  if (Test-Path "$repo\data") {
    New-Item -ItemType Directory -Path "$Out\data" | Out-Null
    Copy-Item "$repo\data\*" "$Out\data" -Recurse -Force
    foreach ($private in @("settings.json", "enquiries.jsonl", ".session_secret")) {
      Remove-Item "$Out\data\$private" -ErrorAction SilentlyContinue
    }
  } else {
    New-Item -ItemType Directory -Path "$Out\data\uploads" | Out-Null
    Write-Host "  (no data folder in GitHub yet: the site will start with its built-in text)" -ForegroundColor Yellow
  }
  if (-not (Test-Path "$Out\data\content.json")) {
    Write-Host "  WARNING: data\content.json is missing. Your saved admin edits are not in GitHub, so the new server would start with default text." -ForegroundColor Yellow
  }

  Step 6 "Adding the installers and the guide"
  foreach ($f in @("install-windows.ps1", "install-linux.sh", "backup-windows.ps1", "config.env.example", "Caddyfile.example", "topform.service", "nginx.conf.example")) {
    if (Test-Path "$repo\deploy\$f") { Copy-Item "$repo\deploy\$f" $Out }
  }
  foreach ($f in @("DEPLOYMENT-GUIDE.html", "DEPLOYMENT-GUIDE.md")) {
    if (Test-Path "$repo\$f") { Copy-Item "$repo\$f" $Out }
  }
  $commit = (git rev-parse --short HEAD)
  "Topform website release`r`nBuilt: $(Get-Date -Format 'yyyy-MM-dd HH:mm')`r`nFrom GitHub commit: $commit" | Set-Content "$Out\VERSION.txt"

  Step 7 "Packing it into a single file"
  if (Test-Path "$Out.zip") { Remove-Item "$Out.zip" -Force }
  Compress-Archive -Path "$Out\*" -DestinationPath "$Out.zip" -Force
  if (Get-Command tar -ErrorAction SilentlyContinue) {
    if (Test-Path "$Out.tar.gz") { Remove-Item "$Out.tar.gz" -Force }
    tar -czf "$Out.tar.gz" -C $Out .
  }

  Write-Host ""
  Write-Host "DONE. The deployment package is ready:" -ForegroundColor Green
  Write-Host "  Folder : $Out"
  Write-Host "  Windows server file : $Out.zip"
  if (Test-Path "$Out.tar.gz") { Write-Host "  Linux server file   : $Out.tar.gz" }
  Write-Host ""
  Write-Host "Next: copy that file to the company server and run the installer inside it (see DEPLOYMENT-GUIDE, Part 3 and 4)."
}
catch {
  Write-Host ""
  Write-Host "STOPPED: $($_.Exception.Message)" -ForegroundColor Red
  Write-Host "Copy the red text above and send it to whoever helps you with the website."
  exit 1
}
