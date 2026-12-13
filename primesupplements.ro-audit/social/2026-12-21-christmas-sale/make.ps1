# Imaginile Christmas Sale 21–27.12.2026 (feed 1080x1080 + story 1080x1920, negru și alb cu „Codul meu”).
# Bază: imaginile Black Friday 2026 (baza/), din care se păstrează produsele, logo-ul, dungile roșii și câmpul „Codul meu";
# blocul de text din stânga-sus se acoperă cu fundalul (interpolat pe fiecare rând) și se scrie textul de Crăciun.
# Rulare: powershell -File make.ps1   → out/craciun-<format>-<mesaj>-<culoare>.jpg
Add-Type -AssemblyName System.Drawing
$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$OUT = Join-Path $ROOT 'out'; New-Item -ItemType Directory -Force $OUT | Out-Null
$PX = [System.Drawing.GraphicsUnit]::Pixel
$RED = [System.Drawing.Color]::FromArgb(236,30,36)
$WHITE = [System.Drawing.Color]::White
$INK = [System.Drawing.Color]::FromArgb(17,17,19)
$FONT = 'Impact'

function Fnt($size){ New-Object System.Drawing.Font($FONT,[single]$size,[System.Drawing.FontStyle]::Regular,$PX) }
function Wd($g,$t,$f){ $g.MeasureString($t,$f,100000,[System.Drawing.StringFormat]::GenericTypographic).Width }
function Txt($g,$t,$f,$col,$x,$y){ $g.DrawString($t,$f,(New-Object System.Drawing.SolidBrush($col)),[single]$x,[single]$y,[System.Drawing.StringFormat]::GenericTypographic) }
function Tracked($g,$x,$y,$t,$f,$col,$tr){
  $b=New-Object System.Drawing.SolidBrush($col)
  foreach($c in $t.ToCharArray()){ if($c -eq ' '){ $x += $f.Size*0.26 + $tr; continue }; $g.DrawString([string]$c,$f,$b,[single]$x,[single]$y,[System.Drawing.StringFormat]::GenericTypographic); $x += (Wd $g ([string]$c) $f) + $tr }
  return $x
}
function TrackedW($g,$t,$f,$tr){ $w=0; foreach($c in $t.ToCharArray()){ if($c -eq ' '){ $w += $f.Size*0.26 + $tr; continue }; $w += (Wd $g ([string]$c) $f) + $tr }; $w - $tr }
function SaveJpg($bmp,$path){
  $codec=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | ? { $_.MimeType -eq 'image/jpeg' }
  $ep=New-Object System.Drawing.Imaging.EncoderParameters(1)
  $ep.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality,[long]92)
  $bmp.Save($path,$codec,$ep)
}

# Acoperă blocul de text: pe fiecare rând y0..y1, de la x=0 până înainte de dunga roșie (sau xmax),
# culoarea trece liniar de la pixelul din stânga la pixelul de la marginea zonei.
function Clear-TextBlock($bmp,$y0,$y1,$edgeA,$jarY,$jarX){
  for($y=$y0; $y -le $y1; $y++){
    $edge=[int]($edgeA - 0.25*$y)   # marginea stângă a dungii roșii (măsurată: linie dreaptă, pantă -1/4)
    $xe=[Math]::Max(10,$edge-14)
    if($jarY -and $y -ge $jarY){ $xe=$jarX }   # sub rândul ăsta încep borcanele: nu le atingem
    $L=$bmp.GetPixel(3,$y); $R=$bmp.GetPixel($xe,$y)
    for($x=0; $x -lt $xe; $x++){
      $t=$x/$xe
      $bmp.SetPixel($x,$y,[System.Drawing.Color]::FromArgb([int]($L.R+($R.R-$L.R)*$t),[int]($L.G+($R.G-$L.G)*$t),[int]($L.B+($R.B-$L.B)*$t)))
    }
  }
}

function Flake($g,$cx,$cy,$r,$col){
  $pen=New-Object System.Drawing.Pen($col,[single]([Math]::Max(2,$r/9))); $pen.StartCap='Round'; $pen.EndCap='Round'
  for($i=0;$i -lt 6;$i++){
    $a=[Math]::PI*$i/3; $ex=$cx+$r*[Math]::Cos($a); $ey=$cy+$r*[Math]::Sin($a)
    $g.DrawLine($pen,[single]$cx,[single]$cy,[single]$ex,[single]$ey)
    foreach($s in @(-1,1)){ $mx=$cx+0.6*$r*[Math]::Cos($a); $my=$cy+0.6*$r*[Math]::Sin($a); $b=$a+$s*0.6
      $g.DrawLine($pen,[single]$mx,[single]$my,[single]($mx+0.3*$r*[Math]::Cos($b)),[single]($my+0.3*$r*[Math]::Sin($b))) }
  }
}

$LAYOUT = @{
  feed  = @{ y0=70;  y1=650;  edgeA=1045; jarY=598; jarX=500; top=88;  ts=128; step=140; band=54;  flakes=@(@(880,125,24),@(945,205,14),@(850,255,10)) }
  story = @{ y0=330; y1=1095; edgeA=1150; jarY=0; jarX=0; top=352; ts=150; step=165; band=58; flakes=@(@(890,420,24),@(960,500,14),@(865,560,10)) }
}
$MESAJE = @(
  @{ id='incepe-luni'; tag='ÎNCEPE LUNI';     sub='21–27 DECEMBRIE' },
  @{ id='a-inceput';   tag='A ÎNCEPUT';       sub='PÂNĂ PE 27 DECEMBRIE' },
  @{ id='ultimele';    tag='ULTIMELE ZILE';   sub='PÂNĂ PE 27 DECEMBRIE' },
  @{ id='azi';         tag='AZI E ULTIMA ZI'; sub='PÂNĂ LA 23:59' }
)
$ONLY = $args[0]   # opțional: un singur fișier de probă, ex. "feed-a-inceput-negru"

foreach($fmt in @('feed','story')){
  $L=$LAYOUT[$fmt]
  foreach($col in @('negru','alb')){
    $isWhite = ($col -eq 'alb')
    $titleCol = if($isWhite){ $INK } else { $WHITE }
    $flakeCol = if($isWhite){ [System.Drawing.Color]::FromArgb(70,17,17,19) } else { [System.Drawing.Color]::FromArgb(150,255,255,255) }
    foreach($m in $MESAJE){
      $name="$fmt-$($m.id)-$col"
      if($ONLY -and $ONLY -ne $name){ continue }
      $src=[System.Drawing.Image]::FromFile((Join-Path $ROOT "baza\bf-$fmt-lansare-$col.jpg"))
      $bmp=New-Object System.Drawing.Bitmap($src.Width,$src.Height); $g0=[System.Drawing.Graphics]::FromImage($bmp); $g0.DrawImage($src,0,0,$src.Width,$src.Height); $g0.Dispose(); $src.Dispose()
      Clear-TextBlock $bmp $L.y0 $L.y1 $L.edgeA $L.jarY $L.jarX
      $g=[System.Drawing.Graphics]::FromImage($bmp); $g.SmoothingMode='AntiAlias'; $g.TextRenderingHint='AntiAlias'; $g.InterpolationMode='HighQualityBicubic'
      $x=90; $y=$L.top
      $ft=Fnt 50; $tw=TrackedW $g $m.tag $ft 4
      $boxCol = if($isWhite){ $INK } else { $WHITE }; $tagCol = if($isWhite){ $WHITE } else { $RED }
      $g.FillRectangle((New-Object System.Drawing.SolidBrush($boxCol)),$x,$y,[int]($tw+44),76)
      [void](Tracked $g ($x+22) ($y+11) $m.tag $ft $tagCol 4)
      $fT=Fnt $L.ts
      Txt $g 'CHRISTMAS' $fT $titleCol ($x-5) ($y+88)
      Txt $g 'SALE' $fT $RED ($x-5) ($y+88+$L.step)
      $band='REDUCERI DE PÂNĂ LA 28%'; $fb=Fnt $L.band; $bw=TrackedW $g $band $fb 1
      $by=$y+88+$L.step+[int]($L.ts*1.22)
      $g.FillRectangle((New-Object System.Drawing.SolidBrush($RED)),$x,$by,[int]($bw+44),[int]($L.band*1.42))
      [void](Tracked $g ($x+22) ($by+10) $band $fb $WHITE 1)
      [void](Tracked $g $x ($by+[int]($L.band*1.42)+28) $m.sub (Fnt 44) $titleCol 4)
      foreach($fl in $L.flakes){ Flake $g $fl[0] $fl[1] $fl[2] $flakeCol }
      $g.Dispose()
      SaveJpg $bmp (Join-Path $OUT "craciun-$name.jpg"); $bmp.Dispose()
    }
  }
}
Write-Output (Get-ChildItem $OUT | Select-Object -ExpandProperty Name)
