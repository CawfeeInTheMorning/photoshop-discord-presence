$vbs = Join-Path ([Environment]::GetFolderPath('Startup')) 'PhotoshopDiscordBridge.vbs'
Remove-Item $vbs -ErrorAction SilentlyContinue
Write-Host "Auto-start removed."
