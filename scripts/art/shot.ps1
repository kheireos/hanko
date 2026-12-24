param([string]$Page,[string]$Query="",[int]$W=512,[int]$H=512,[string]$Out,[string]$Bg="")
$s = Split-Path $MyInvocation.MyCommand.Path
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$u = "file:///" + ((Join-Path $s $Page) -replace '\\','/') + $Query
$o = Join-Path $s $Out
if (Test-Path $o) { Remove-Item $o }
$a = @("--headless=new","--disable-gpu","--hide-scrollbars","--no-first-run","--allow-file-access-from-files","--user-data-dir=`"$s\edgeprof`"","--virtual-time-budget=20000","--window-size=$W,$H","--force-device-scale-factor=1","--screenshot=`"$o`"")
if ($Bg) { $a += "--default-background-color=$Bg" }
$a += "`"$u`""
$p = Start-Process $edge -ArgumentList $a -PassThru -WindowStyle Hidden
$p.WaitForExit(90000) | Out-Null
for ($i=0; $i -lt 40 -and -not (Test-Path $o); $i++) { Start-Sleep -Milliseconds 250 }
if (Test-Path $o) { "ok $Out" } else { "FAILED $Out" }
