# Postarea „Card cadou Prime Supplements” (18.12.2026): feed 1080x1350 + story 1080x1920, pornind de la poza cardului din Shopify Files.
# Rulare: powershell -File make.ps1  → out/card-cadou-feed.jpg, out/card-cadou-story.jpg
Add-Type -AssemblyName System.Drawing
$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$OUT = Join-Path $ROOT 'out'; New-Item -ItemType Directory -Force $OUT | Out-Null
$PX=[System.Drawing.GraphicsUnit]::Pixel
$RED=[System.Drawing.Color]::FromArgb(236,30,36); $WHITE=[System.Drawing.Color]::White; $GREY=[System.Drawing.Color]::FromArgb(190,190,190)
$GT=[System.Drawing.StringFormat]::GenericTypographic
function Fnt($n,$s,$st='Regular'){ New-Object System.Drawing.Font($n,[single]$s,[System.Drawing.FontStyle]::$st,$PX) }
function Wd($g,$t,$f){ $g.MeasureString($t,$f,100000,$GT).Width }
function Ctr($g,$t,$f,$col,$W,$y){ $x=($W-(Wd $g $t $f))/2; $g.DrawString($t,$f,(New-Object System.Drawing.SolidBrush($col)),[single]$x,[single]$y,$GT) }
function SaveJpg($bmp,$path){ $c=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'}; $ep=New-Object System.Drawing.Imaging.EncoderParameters(1); $ep.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality,[long]92); $bmp.Save($path,$c,$ep) }
$card=[System.Drawing.Image]::FromFile((Join-Path $ROOT 'card.png'))
$IMPACT='Impact'; $SANS='Arial'
foreach($fmt in @(@{n='feed';W=1080;H=1350;y1=95;hs=104;cardY=210;cardH=1080;b=1150}, @{n='story';W=1080;H=1920;y1=330;hs=118;cardY=520;cardH=1080;b=1500})){
  $W=$fmt.W;$H=$fmt.H
  $bmp=New-Object System.Drawing.Bitmap($W,$H); $g=[System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode='AntiAlias'; $g.TextRenderingHint='AntiAlias'; $g.InterpolationMode='HighQualityBicubic'
  $g.Clear([System.Drawing.Color]::FromArgb(14,14,14))
  # cardul: poza întreagă (1600x1600), scalată la lățimea imaginii; fundalul = culoarea de la marginea pozei
  $edge=([System.Drawing.Bitmap]$card).GetPixel(5,5); $g.Clear($edge)
  $g.DrawImage($card,0,$fmt.cardY,$W,$W)
  $y=$fmt.y1
  Ctr $g 'NOU PE PRIMESUPPLEMENTS.RO' (Fnt $SANS 30 'Bold') $RED $W $y; $y+=70
  Ctr $g 'NU ȘTII CE SĂ-I IEI?' (Fnt $IMPACT $fmt.hs) $WHITE $W $y; $y+=$fmt.hs*1.08
  Ctr $g 'DĂ-I UN CARD CADOU' (Fnt $IMPACT $fmt.hs) $RED $W $y
  $y=$fmt.b
  Ctr $g 'Ajunge pe e-mail în aceeași zi' (Fnt $SANS 40 'Bold') $WHITE $W $y; $y+=58
  Ctr $g 'Nu depinde de curier · se folosește 12 luni' (Fnt $SANS 32) $GREY $W $y
  if($fmt.n -eq 'story'){
    $y+=120; $bw=560;$bh=96;$bx=($W-$bw)/2
    $g.FillRectangle((New-Object System.Drawing.SolidBrush($RED)),[single]$bx,[single]$y,[single]$bw,[single]$bh)
    Ctr $g 'PRIMESUPPLEMENTS.RO' (Fnt $SANS 36 'Bold') $WHITE $W ($y+28)
  }
  $g.Dispose(); SaveJpg $bmp (Join-Path $OUT "card-cadou-$($fmt.n).jpg"); $bmp.Dispose()
}
$card.Dispose()
