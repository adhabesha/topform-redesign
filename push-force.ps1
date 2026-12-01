# Force-push this folder to GitHub; Render then redeploys automatically.
# Run from the site folder:  powershell -ExecutionPolicy Bypass -File .\push-force.ps1
param(
  [string]$Repo   = "adhabesha/topform-redesign",
  [string]$Branch = "main"
)
$ErrorActionPreference = "Stop"
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "Install git first: winget install Git.Git" }
if (-not (Test-Path .git)) { git init -b $Branch }
$url = "https://github.com/$Repo.git"
if (git remote | Select-String -SimpleMatch "origin") { git remote set-url origin $url } else { git remote add origin $url }

# The admin saves content.json and uploads straight to GitHub (data/ folder).
# A force push would erase them, so pull the latest data/ from GitHub first.
git fetch origin $Branch 2>$null
if ($LASTEXITCODE -eq 0) {
  git checkout "origin/$Branch" -- data 2>$null
  if ($LASTEXITCODE -eq 0) { Write-Host "Kept the latest admin edits (data/) from GitHub." }
}

git add -A
git commit -m "Update site: hero link, quote form, page editor, image slots" 2>$null
git push --force -u origin "HEAD:$Branch"
if ($LASTEXITCODE -ne 0) { throw "Push failed. Check you are logged in to GitHub (gh auth login)." }
Write-Host "Force-pushed to https://github.com/$Repo ($Branch). Render will redeploy in a minute or two."
