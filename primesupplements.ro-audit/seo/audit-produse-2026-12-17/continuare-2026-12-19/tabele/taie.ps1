# Taie marginea albă de jos și salvează JPEG calitate 92. Rulare: powershell -File taie.ps1 <in.png> <out.jpg>
param($in, $out)
Add-Type -AssemblyName System.Drawing
$b = [System.Drawing.Bitmap]::FromFile((Resolve-Path $in))
$last = 0
for ($y = $b.Height - 1; $y -ge 0; $y--) {
  $alb = $true
  for ($x = 0; $x -lt $b.Width; $x += 3) { $p = $b.GetPixel($x, $y); if ($p.R -lt 245 -or $p.G -lt 245 -or $p.B -lt 245) { $alb = $false; break } }
  if (-not $alb) { $last = $y; break }
}
$h = [Math]::Min($b.Height, $last + 40)
$c = $b.Clone((New-Object System.Drawing.Rectangle 0, 0, $b.Width, $h), $b.PixelFormat)
$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 92L
$c.Save($out, $enc, $ep)
Write-Output "$out $($c.Width)x$($c.Height)"
$c.Dispose(); $b.Dispose()
