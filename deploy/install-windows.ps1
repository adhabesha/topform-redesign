# install-windows.ps1 - installs (or updates) the Topform website on a Windows server.
# Run it as Administrator from INSIDE the unzipped topform-release folder.
param(
  [string]$InstallDir = "C:\topform"
)
$ErrorActionPreference = "Stop"

function Say($t)  { Write-Host $t -ForegroundColor Cyan }
function Ok($t)   { Write-Host $t -ForegroundColor Green }
function Fail($t) { Write-Host ""; Write-Host "ERROR: $t" -ForegroundColor Red; exit 1 }
function Plain($secure) {
  $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
}
function WriteUtf8($path, $text) { [System.IO.File]::WriteAllText($path, $text, (New-Object System.Text.UTF8Encoding($false))) }

$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $isAdmin) { Fail "Close this window. Right-click PowerShell, choose 'Run as administrator', go to the release folder and run the script again." }

$here = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not (Test-Path "$here\app.exe")) { Fail "app.exe was not found next to this script. Run the script from inside the unzipped topform-release folder." }

$update = Test-Path "$InstallDir\config.env"

# stop the running site (if any)
Get-ScheduledTask -TaskName "TopformSite" -ErrorAction SilentlyContinue | Stop-ScheduledTask -ErrorAction SilentlyContinue
Get-Process -Name app -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq "$InstallDir\app.exe" } | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

New-Item -ItemType Directory -Force -Path $InstallDir, "$InstallDir\logs", "$InstallDir\backups" | Out-Null
if (Test-Path "$InstallDir\app.exe") { Copy-Item "$InstallDir\app.exe" "$InstallDir\app.previous.exe" -Force }
Copy-Item "$here\app.exe" "$InstallDir\app.exe" -Force
Copy-Item "$here\backup-windows.ps1" "$InstallDir\backup.ps1" -Force

$domain = ""
if ($update) {
  Say "An existing installation was found in $InstallDir. Updating the program only; your settings and data are untouched."
} else {
  Say "First-time installation into $InstallDir"
  if (Test-Path "$here\data") { Copy-Item "$here\data" "$InstallDir\data" -Recurse -Force } else { New-Item -ItemType Directory -Force -Path "$InstallDir\data\uploads" | Out-Null }

  Write-Host ""
  Write-Host "Question 1 of 2: the website address"
  Write-Host "  Type the domain name people will use, for example  www.yourcompany.com"
  Write-Host "  (several names can be typed with a space between them)."
  Write-Host "  Press Enter if the site is only for your internal network."
  $domain = (Read-Host "Domain name").Trim()

  Write-Host ""
  Write-Host "Question 2 of 2: the ADMIN password (used to log in at /admin to edit the website)"
  while ($true) {
    $a = Plain (Read-Host "Choose an admin password (at least 10 characters)" -AsSecureString)
    $b = Plain (Read-Host "Type it again" -AsSecureString)
    if ($a -ne $b) { Write-Host "The two passwords are different. Try again." -ForegroundColor Yellow; continue }
    if ($a.Length -lt 10) { Write-Host "Too short. Use at least 10 characters." -ForegroundColor Yellow; continue }
    if ($a -match '^["'']' -or $a -match '["'']$') { Write-Host "Please do not start or end the password with a quote mark." -ForegroundColor Yellow; continue }
    break
  }
  $port = "80"; if ($domain) { $port = "8080" }
  $cfg = "# Topform settings. After changing a value, restart the website (guide, Part 8).`r`n" +
         "ADMIN_PASSWORD=$a`r`nPORT=$port`r`nDATA_DIR=data`r`nMAX_UPLOAD_MB=40`r`nHOME_PAGE=home-9.html`r`n"
  WriteUtf8 "$InstallDir\config.env" $cfg
  icacls "$InstallDir\config.env" /inheritance:r /grant:r "SYSTEM:(F)" "Administrators:(F)" | Out-Null
}

# --- the website program, started automatically when the server boots ---
$arg = '/c ""{0}\app.exe" >> "{0}\logs\app.log" 2>&1"' -f $InstallDir
$action = New-ScheduledTaskAction -Execute "cmd.exe" -Argument $arg -WorkingDirectory $InstallDir
$trigger = New-ScheduledTaskTrigger -AtStartup
$principal = New-ScheduledTaskPrincipal -UserId "SYSTEM" -LogonType ServiceAccount -RunLevel Highest
$settings = New-ScheduledTaskSettingsSet -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1) -ExecutionTimeLimit ([TimeSpan]::Zero) -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Register-ScheduledTask -TaskName "TopformSite" -Action $action -Trigger $trigger -Principal $principal -Settings $settings -Force | Out-Null

# --- daily backup at 03:00 ---
$ba = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$InstallDir\backup.ps1`""
Register-ScheduledTask -TaskName "TopformBackup" -Action $ba -Trigger (New-ScheduledTaskTrigger -Daily -At 3am) -Principal $principal -Force | Out-Null

# --- HTTPS front door (Caddy) when a domain name was given ---
if ($domain) {
  New-Item -ItemType Directory -Force -Path "$InstallDir\caddy" | Out-Null
  $caddy = "$InstallDir\caddy\caddy.exe"
  if (-not (Test-Path $caddy)) {
    Say "Downloading Caddy (the free program that provides HTTPS)..."
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    try { Invoke-WebRequest -UseBasicParsing "https://caddyserver.com/api/download?os=windows&arch=amd64" -OutFile $caddy }
    catch { Fail "Could not download Caddy: $($_.Exception.Message). Ask IT to allow internet access from this server, or download caddy.exe yourself from https://caddyserver.com/download and save it as $caddy, then run this script again." }
  }
  $names = ($domain -split '\s+' | Where-Object { $_ }) -join ", "
  $caddyfile = "$names {`r`n`trequest_body {`r`n`t`tmax_size 45MB`r`n`t}`r`n`treverse_proxy 127.0.0.1:8080`r`n}`r`n"
  WriteUtf8 "$InstallDir\caddy\Caddyfile" $caddyfile
  $ca = New-ScheduledTaskAction -Execute $caddy -Argument "run --config `"$InstallDir\caddy\Caddyfile`" --adapter caddyfile" -WorkingDirectory "$InstallDir\caddy"
  Register-ScheduledTask -TaskName "TopformCaddy" -Action $ca -Trigger $trigger -Principal $principal -Settings $settings -Force | Out-Null
}

# --- firewall ---
$ports = "80"; if ($domain -or (Get-ScheduledTask -TaskName "TopformCaddy" -ErrorAction SilentlyContinue)) { $ports = "80,443" }
if (-not (Get-NetFirewallRule -DisplayName "Topform web" -ErrorAction SilentlyContinue)) {
  New-NetFirewallRule -DisplayName "Topform web" -Direction Inbound -Protocol TCP -LocalPort ($ports -split ",") -Action Allow | Out-Null
}

# --- start everything and check ---
Start-ScheduledTask -TaskName "TopformSite"
if (Get-ScheduledTask -TaskName "TopformCaddy" -ErrorAction SilentlyContinue) { Start-ScheduledTask -TaskName "TopformCaddy" }
Start-Sleep -Seconds 6
$portNow = "80"
foreach ($line in (Get-Content "$InstallDir\config.env")) { if ($line -match '^PORT=(\d+)') { $portNow = $Matches[1] } }
try {
  $r = Invoke-WebRequest -UseBasicParsing "http://localhost:$portNow/healthz" -TimeoutSec 10
  Ok "`nThe website is running (health check answered '$($r.Content)')."
} catch {
  Write-Host "`nThe health check did not answer. Last lines of the log:" -ForegroundColor Yellow
  if (Test-Path "$InstallDir\logs\app.log") { Get-Content "$InstallDir\logs\app.log" -Tail 15 }
  Fail "The site did not start. See the guide, Part 9 (Troubleshooting). A common cause is another program already using port $portNow (for example IIS)."
}
Write-Host ""
if ($domain) { Ok "Next: make sure the domain '$domain' points to this server (guide, Part 5), then open https://$domain" }
else         { Ok "Open this in a browser on your network:  http://$env:COMPUTERNAME/   (admin: http://$env:COMPUTERNAME/admin)" }
Ok "Then follow guide Part 6 to log in and set up email."
