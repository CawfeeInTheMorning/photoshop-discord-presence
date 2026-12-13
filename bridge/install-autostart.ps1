# Adds a hidden launcher for the bridge to your Windows Startup folder.
# Run again after moving the bridge folder. Remove with uninstall-autostart.ps1.
$bridge = $PSScriptRoot
$node = (Get-Command node).Source
$startup = [Environment]::GetFolderPath('Startup')
$vbs = Join-Path $startup 'PhotoshopDiscordBridge.vbs'

$content = @"
Set sh = CreateObject("WScript.Shell")
sh.CurrentDirectory = "$bridge"
sh.Run """$node"" ""$bridge\index.js""", 0, False
"@
Set-Content -Path $vbs -Value $content -Encoding ASCII
Write-Host "Installed: $vbs"
Write-Host "The bridge will start hidden every time you log in."
