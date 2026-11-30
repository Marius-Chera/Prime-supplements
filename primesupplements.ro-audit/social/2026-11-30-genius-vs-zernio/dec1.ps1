# Postarea de 1 Decembrie 2026: poza reala din sedinta (fara AI) + tricolor + mesaj. Rulare: powershell -File dec1.ps1
Add-Type -AssemblyName System.Drawing
$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$W=1080; $H=1350; $PX=[System.Drawing.GraphicsUnit]::Pixel
function Fnt($n,$s){ New-Object System.Drawing.Font($n,[single]$s,[System.Drawing.FontStyle]::Regular,$PX) }
function Wd($g,$t,$f){ $g.MeasureString($t,$f,100000,[System.Drawing.StringFormat]::GenericTypographic).Width }
function Cx($g,$t,$f,$c,$y){ $g.DrawString($t,$f,(New-Object System.Drawing.SolidBrush($c)),[single](($W-(Wd $g $t $f))/2),[single]$y,[System.Drawing.StringFormat]::GenericTypographic) }
$img=[System.Drawing.Image]::FromFile((Join-Path $ROOT 'src\cuplu.jpg')); $bmp=New-Object System.Drawing.Bitmap($W,$H); $g=[System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode='AntiAlias'; $g.InterpolationMode='HighQualityBicubic'; $g.TextRenderingHint='AntiAlias'
$s=[Math]::Max($W/$img.Width,$H/$img.Height); $iw=[int]($img.Width*$s); $ih=[int]($img.Height*$s)
$g.DrawImage($img,(New-Object System.Drawing.Rectangle([int](($W-$iw)/2),[int]($H-$ih),$iw,$ih))); $img.Dispose()
$gr=New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Object System.Drawing.Point(0,960)),(New-Object System.Drawing.Point(0,1350)),[System.Drawing.Color]::FromArgb(0,0,0,0),[System.Drawing.Color]::FromArgb(250,0,0,0))
$g.FillRectangle($gr,0,960,$W,390)
$bw=120; $x0=($W-3*$bw)/2
$g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(0,43,127))),$x0,1000,$bw,12)
$g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(252,209,22))),$x0+$bw,1000,$bw,12)
$g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(206,17,38))),$x0+2*$bw,1000,$bw,12)
Cx $g '1 DECEMBRIE' (Fnt 'Segoe UI Semibold' 34) ([System.Drawing.Color]::White) 1030
Cx $g 'LA MULȚI ANI,' (Fnt 'Segoe UI Black' 80) ([System.Drawing.Color]::White) 1072
Cx $g 'ROMÂNIA!' (Fnt 'Segoe UI Black' 92) ([System.Drawing.Color]::FromArgb(236,30,36)) 1156

Cx $g 'Echipa Prime Supplements' (Fnt 'Segoe UI Semibold' 32) ([System.Drawing.Color]::FromArgb(220,220,225)) ($H-76)
$g.Dispose()
$codec=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | ? { $_.MimeType -eq 'image/jpeg' }
$ep=New-Object System.Drawing.Imaging.EncoderParameters(1); $ep.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality,[long]90)
$bmp.Save((Join-Path $ROOT 'out\1-decembrie-2026.jpg'),$codec,$ep); $bmp.Dispose(); 'gata'
