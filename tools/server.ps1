# Small local web server. Needs nothing installed. Only this computer can reach it.
param([int]$Port = 5600, [switch]$NoBrowser)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$types = @{'.html'='text/html; charset=utf-8';'.js'='text/javascript; charset=utf-8';'.mjs'='text/javascript; charset=utf-8';'.css'='text/css; charset=utf-8';'.json'='application/json; charset=utf-8';'.svg'='image/svg+xml';'.png'='image/png';'.jpg'='image/jpeg';'.jpeg'='image/jpeg';'.webp'='image/webp';'.gif'='image/gif';'.woff2'='font/woff2';'.pdf'='application/pdf';'.txt'='text/plain; charset=utf-8';'.xml'='application/xml; charset=utf-8'}
$utf8 = New-Object Text.UTF8Encoding($false)

# Turns a folder of pictures into the list the site reads. Same rules as build.mjs.
function Get-PictureList([string]$folder) {
  $dir = Join-Path $root $folder
  if (-not (Test-Path -LiteralPath $dir)) { return '[]' }
  $info = $null; $order = @()
  $detail = Join-Path $dir 'details.json'
  if (Test-Path -LiteralPath $detail) {
    try { $info = [IO.File]::ReadAllText($detail, $utf8) | ConvertFrom-Json; $order = @($info.PSObject.Properties.Name) }
    catch { Write-Host "  $folder\details.json has a typo, so it was skipped." -ForegroundColor Yellow }
  }
  $files = @(Get-ChildItem -LiteralPath $dir -File | Where-Object { $_.Extension -match '^\.(png|jpe?g|webp|gif)$' })
  $files = @($files | Sort-Object @{Expression = { [array]::IndexOf($order, $_.BaseName) }}, Name)
  $rows = foreach ($f in $files) {
    $row = [ordered]@{ file = $f.Name; name = $f.BaseName }
    if ($folder -ne 'gallery') {
      $cut = $f.BaseName.LastIndexOf(' - ')
      if ($cut -gt 0) { $row.name = $f.BaseName.Substring(0, $cut); $row.issuer = $f.BaseName.Substring($cut + 3) }
    }
    if ($info -and $order -contains $f.BaseName) { foreach ($p in $info.($f.BaseName).PSObject.Properties) { $row[$p.Name] = $p.Value } }
    New-Object PSObject -Property $row | Select-Object @($row.Keys) | ConvertTo-Json -Compress
  }
  return '[' + (@($rows) -join ',') + ']'
}
function Save-List([string]$folder, [string]$json) {
  $path = Join-Path $root "$folder\list.json"
  if (-not (Test-Path -LiteralPath $path) -or [IO.File]::ReadAllText($path, $utf8) -ne $json) { try { [IO.File]::WriteAllText($path, $json, $utf8) } catch {} }
}

# True when another program already answers on this port (Windows can let two share one).
function Test-PortBusy([int]$p) {
  foreach ($h in '127.0.0.1','::1') {
    $c = New-Object Net.Sockets.TcpClient([Net.IPAddress]::Parse($h).AddressFamily)
    try { if ($c.ConnectAsync($h, $p).Wait(250) -and $c.Connected) { return $true } } catch {} finally { $c.Close() }
  }
  return $false
}

$listener = $null
foreach ($p in $Port..($Port + 20)) {
  if (Test-PortBusy $p) { continue }
  $try = New-Object Net.HttpListener
  $try.Prefixes.Add("http://localhost:$p/")
  try { $try.Start(); $listener = $try; $Port = $p; break } catch { $try.Close() }
}
if (-not $listener) { Write-Host "  No free port was found between $Port and $($Port + 20)." -ForegroundColor Red; exit 1 }
foreach ($f in 'certifications','competitions','gallery') { Save-List $f (Get-PictureList $f) }
$url = "http://localhost:$Port/"
Write-Host "  Your portfolio is running at $url" -ForegroundColor Cyan
Write-Host "  Keep this window open. Close it to stop the site."
Write-Host "  Add pictures to the certifications, competitions or gallery folder and the page updates itself."
if (-not $NoBrowser) { Start-Process $url }

while ($listener.IsListening) {
  $ctx = $listener.GetContext(); $res = $ctx.Response
  try {
    $rel = [Uri]::UnescapeDataString(($ctx.Request.RawUrl -split '\?')[0]).TrimStart('/')
    if ($rel -eq '') { $rel = 'index.html' }
    $res.Headers.Add('Cache-Control', 'no-store')
    if ($rel -match '^(certifications|competitions|gallery)/list\.json$') {
      $json = Get-PictureList $Matches[1]; Save-List $Matches[1] $json
      $bytes = $utf8.GetBytes($json); $res.ContentType = $types['.json']
    } else {
      $full = [IO.Path]::GetFullPath((Join-Path $root $rel))
      if (-not $full.StartsWith($root + '\') -or -not (Test-Path -LiteralPath $full -PathType Leaf)) { $res.StatusCode = 404; $bytes = $utf8.GetBytes('Not found') }
      else { $bytes = [IO.File]::ReadAllBytes($full); $t = $types[[IO.Path]::GetExtension($full).ToLower()]; if (-not $t) { $t = 'application/octet-stream' }; $res.ContentType = $t }
    }
    $res.ContentLength64 = $bytes.Length
    if ($ctx.Request.HttpMethod -ne 'HEAD') { $res.OutputStream.Write($bytes, 0, $bytes.Length) }
  } catch {} finally { try { $res.Close() } catch {} }
}
