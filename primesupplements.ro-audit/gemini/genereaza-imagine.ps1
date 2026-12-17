# Poze AI cu Gemini de pe PC (17.12.2026, cerut de Marius: „fixeaza problema si rezolva sa putem genera poze in AI”).
# Cheia: GEMINI_API_KEY_IMAGINI (cheia platita …6K6g, proiectul „Imagini blog shopify”, Tier 1), salvata cu
# „D:\Proiecte Claude\Prime Supplements\Salveaza cheia Gemini IMAGINI.cmd”. Cheia gratuita (GEMINI_API_KEY) are cota 0 la imagini.
# Folosire:
#   powershell -NoProfile -ExecutionPolicy Bypass -File genereaza-imagine.ps1 -Prompt "..." -Iesire C:\cale\poza.png [-Referinta packshot.jpg,alta.jpg] [-Format 4:5] [-Model gemini-3.1-flash-image]
# Referinta = ambalajul real (packshot): modelul pastreaza eticheta si construieste decorul in jurul lui.
param(
  [Parameter(Mandatory=$true)][string]$Prompt,
  [Parameter(Mandatory=$true)][string]$Iesire,
  [string[]]$Referinta = @(),
  [string]$Format = "1:1",
  [string]$Model = "gemini-3.1-flash-image"
)
$ErrorActionPreference = "Stop"
$k = [Environment]::GetEnvironmentVariable("GEMINI_API_KEY_IMAGINI", "User")
if (-not $k) { Write-Output "Lipseste GEMINI_API_KEY_IMAGINI: dublu-click pe 'Salveaza cheia Gemini IMAGINI.cmd' dupa ce copiezi cheia …6K6g din AI Studio."; exit 2 }
$parts = @()
foreach ($r in $Referinta) {
  if ($r -match '^https?://') { $tmp = [IO.Path]::GetTempFileName(); Invoke-WebRequest -Uri (($r -split '\?')[0] + '?format=jpg&width=1600') -OutFile $tmp -UseBasicParsing; $r = $tmp; $mime = "image/jpeg" }
  else { $mime = if ($r -match '\.png$') { "image/png" } else { "image/jpeg" } }
  $parts += @{ inlineData = @{ mimeType = $mime; data = [Convert]::ToBase64String([IO.File]::ReadAllBytes($r)) } }
}
$parts += @{ text = $Prompt }
$body = @{ contents = @(@{ parts = $parts }); generationConfig = @{ responseModalities = @("IMAGE"); imageConfig = @{ aspectRatio = $Format } } } | ConvertTo-Json -Depth 10 -Compress
$modele = @($Model, "gemini-2.5-flash-image", "gemini-3-pro-image") | Select-Object -Unique
foreach ($m in $modele) {
  try {
    $r = Invoke-RestMethod -Method Post -Uri "https://generativelanguage.googleapis.com/v1beta/models/$($m):generateContent" -Headers @{ "x-goog-api-key" = $k } -ContentType "application/json; charset=utf-8" -Body ([Text.Encoding]::UTF8.GetBytes($body)) -TimeoutSec 180
    $p = $r.candidates[0].content.parts | Where-Object { $_.inlineData } | Select-Object -First 1
    if ($p) {
      $dir = Split-Path -Parent $Iesire; if ($dir) { New-Item -ItemType Directory -Force $dir | Out-Null }
      [IO.File]::WriteAllBytes($Iesire, [Convert]::FromBase64String($p.inlineData.data))
      Write-Output "OK $m -> $Iesire"; exit 0
    }
    Write-Output ("$($m): fara imagine (" + [string]$r.candidates[0].finishReason + ")")
  } catch {
    $msg = $_.ErrorDetails.Message; if (-not $msg) { $msg = $_.Exception.Message }
    Write-Output ("$($m) EROARE: " + (($msg -replace '\s+', ' ').Substring(0, [Math]::Min(260, $msg.Length))))
  }
}
exit 1
