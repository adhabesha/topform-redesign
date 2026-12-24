# Daily backup of the website data (content, pictures, email settings, enquiries). Kept for 30 days.
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$stamp = Get-Date -Format "yyyy-MM-dd"
$dest = Join-Path $root "backups\topform-data-$stamp.zip"
New-Item -ItemType Directory -Force -Path (Join-Path $root "backups") | Out-Null
if (Test-Path $dest) { Remove-Item $dest -Force }
Compress-Archive -Path (Join-Path $root "data\*") -DestinationPath $dest -Force
Get-ChildItem (Join-Path $root "backups") -Filter "topform-data-*.zip" |
  Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-30) } | Remove-Item -Force
