# Planul Instagram dupa modelul Genius (30.11.2026): slide-urile 2-3 ale caruselelor de produs,
# retetele cu titlu si coperta cu oameni (decupaj 4:5). .NET System.Drawing, fara Python.
# Rulare: powershell -File make.ps1
Add-Type -AssemblyName System.Drawing
$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$SRC  = Join-Path $ROOT 'src'; $OUT = Join-Path $ROOT 'out'
New-Item -ItemType Directory -Force $OUT | Out-Null
$LOGO = [System.Drawing.Image]::FromFile((Join-Path (Split-Path $ROOT) 'logo-dark.png'))
$BG   = [System.Drawing.Color]::FromArgb(242,242,242)
$RED  = [System.Drawing.Color]::FromArgb(236,30,36)
$INK  = [System.Drawing.Color]::FromArgb(17,17,19)
$GREY = [System.Drawing.Color]::FromArgb(110,110,116)
$WHITE= [System.Drawing.Color]::White
$PX   = [System.Drawing.GraphicsUnit]::Pixel
$W=1080; $H=1350
function Fnt($name,$size,$bold=$false){ $st = if($bold){[System.Drawing.FontStyle]::Bold}else{[System.Drawing.FontStyle]::Regular}; New-Object System.Drawing.Font($name,[single]$size,$st,$PX) }
function Wd($g,$t,$f){ $g.MeasureString($t,$f,100000,[System.Drawing.StringFormat]::GenericTypographic).Width }
function Fit($g,$t,$name,$size,$maxw){ $f=Fnt $name $size; while((Wd $g $t $f) -gt $maxw -and $size -gt 20){ $size-=2; $f=Fnt $name $size }; $f }
function Txt($g,$t,$f,$col,$x,$y){ $g.DrawString($t,$f,(New-Object System.Drawing.SolidBrush($col)),[single]$x,[single]$y,[System.Drawing.StringFormat]::GenericTypographic) }
function Tracked($g,$x,$y,$t,$f,$col,$tr){ $b=New-Object System.Drawing.SolidBrush($col); foreach($c in $t.ToCharArray()){ $g.DrawString([string]$c,$f,$b,[single]$x,[single]$y,[System.Drawing.StringFormat]::GenericTypographic); $x += (Wd $g ([string]$c) $f) + $tr } }
function Wrap($g,$t,$f,$col,$x,$y,$maxw,$lh){
  $line=''; foreach($w in $t.Split(' ')){ $try = if($line){"$line $w"}else{$w}; if((Wd $g $try $f) -gt $maxw){ Txt $g $line $f $col $x $y; $y+=$lh; $line=$w } else { $line=$try } }
  if($line){ Txt $g $line $f $col $x $y; $y+=$lh }; $y
}
function SaveJpg($bmp,$path){
  $codec=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | ? { $_.MimeType -eq 'image/jpeg' }
  $ep=New-Object System.Drawing.Imaging.EncoderParameters(1)
  $ep.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality,[long]90)
  $bmp.Save($path,$codec,$ep)
}
function NewG($bmp){ $g=[System.Drawing.Graphics]::FromImage($bmp); $g.SmoothingMode='AntiAlias'; $g.InterpolationMode='HighQualityBicubic'; $g.TextRenderingHint='AntiAlias'; $g.PixelOffsetMode='HighQuality'; $g }
function RoundRect($g,$brush,$x,$y,$w,$h,$r){ $p=New-Object System.Drawing.Drawing2D.GraphicsPath; $d=2*$r
  $p.AddArc($x,$y,$d,$d,180,90); $p.AddArc($x+$w-$d,$y,$d,$d,270,90); $p.AddArc($x+$w-$d,$y+$h-$d,$d,$d,0,90); $p.AddArc($x,$y+$h-$d,$d,$d,90,90); $p.CloseFigure(); $g.FillPath($brush,$p) }
function Footer($g,$n,$tot){
  $g.FillRectangle((New-Object System.Drawing.SolidBrush($RED)),0,($H-110),$W,110)
  Txt $g 'primesupplements.ro' (Fnt 'Segoe UI Semibold' 36) $WHITE 70 ($H-80)
  $t="$n / $tot"; $f=Fnt 'Segoe UI Semibold' 32; Txt $g $t $f $WHITE ($W-70-(Wd $g $t $f)) ($H-78)
}
function Header($g,$tag){
  $lw=190; $lh=[int]($LOGO.Height*$lw/$LOGO.Width); $g.DrawImage($LOGO,(New-Object System.Drawing.Rectangle(70,64,$lw,$lh)))
  Tracked $g 70 160 $tag (Fnt 'Segoe UI Semibold' 26) $RED 4
}
function Check($g,$x,$y,$s){
  $g.FillEllipse((New-Object System.Drawing.SolidBrush($RED)),$x,$y,$s,$s)
  $pen=New-Object System.Drawing.Pen($WHITE,[single]($s*0.13)); $pen.StartCap='Round'; $pen.EndCap='Round'; $pen.LineJoin='Round'
  $pts=[System.Drawing.PointF[]]@((New-Object System.Drawing.PointF(($x+$s*0.27),($y+$s*0.52))),(New-Object System.Drawing.PointF(($x+$s*0.44),($y+$s*0.68))),(New-Object System.Drawing.PointF(($x+$s*0.74),($y+$s*0.34))))
  $g.DrawLines($pen,$pts)
}

# Slide 2 - infografic: titlu, produsul pe card alb, 4 bife, 3 casete jos (gramaj / portii / lei pe portie)
function InfoSlide($out,$tag,$title,$pack,$checks,$boxes,$note){
  $bmp=New-Object System.Drawing.Bitmap($W,$H); $g=NewG $bmp; $g.Clear($BG)
  Header $g $tag
  $y = Wrap $g $title (Fnt 'Segoe UI Black' 60) $INK 70 200 ($W-140) 68
  $top=[Math]::Max($y+20,350)
  $cw=440; $ch=560; RoundRect $g ([System.Drawing.Brushes]::White) 70 $top $cw $ch 28
  $img=[System.Drawing.Image]::FromFile($pack); $s=[Math]::Min(($cw-60)/$img.Width,($ch-60)/$img.Height)
  $iw=[int]($img.Width*$s); $ih=[int]($img.Height*$s); $g.DrawImage($img,(New-Object System.Drawing.Rectangle([int](70+($cw-$iw)/2),[int]($top+($ch-$ih)/2),$iw,$ih))); $img.Dispose()
  $bx=540; $by=$top+10; $rowH=[int]($ch/$checks.Count)
  foreach($c in $checks){
    Check $g $bx ($by+4) 50
    $fv=Fnt 'Segoe UI Black' 46; Txt $g $c[0] $fv $INK ($bx+68) ($by-6)
    Wrap $g $c[1] (Fnt 'Segoe UI Semibold' 28) $GREY ($bx+68) ($by+48) ($W-70-$bx-68) 32 | Out-Null
    $by+=$rowH
  }
  $yb=$top+$ch+34; $bw=[int](($W-140-2*24)/3); $bh=170; $i=0
  foreach($b in $boxes){
    $xx=70+$i*($bw+24); $br = if($i -eq 2){ New-Object System.Drawing.SolidBrush($INK) } else { [System.Drawing.Brushes]::White }
    RoundRect $g $br $xx $yb $bw $bh 22
    $col = if($i -eq 2){ $WHITE } else { $INK }
    $fv=Fit $g $b[0] 'Segoe UI Black' 58 ($bw-30); $tw=Wd $g $b[0] $fv; Txt $g $b[0] $fv $RED ($xx+($bw-$tw)/2) ($yb+26)
    $fl=Fnt 'Segoe UI Semibold' 26; $tw=Wd $g $b[1] $fl; Txt $g $b[1] $fl $col ($xx+($bw-$tw)/2) ($yb+108)
    $i++
  }
  if($note){ Wrap $g $note (Fnt 'Segoe UI' 22) $GREY 70 ($yb+$bh+18) ($W-140) 27 | Out-Null }
  Footer $g 2 3; $g.Dispose(); SaveJpg $bmp $out; $bmp.Dispose()
}

# Slide 3 - cum il folosesti: 3 pasi mari numerotati + avertizare
function HowSlide($out,$tag,$title,$steps,$note){
  $bmp=New-Object System.Drawing.Bitmap($W,$H); $g=NewG $bmp; $g.Clear($INK)
  $g.FillRectangle((New-Object System.Drawing.SolidBrush($RED)),70,170,60,6)
  Tracked $g 70 196 $tag (Fnt 'Segoe UI Semibold' 26) $WHITE 4
  $y = Wrap $g $title (Fnt 'Segoe UI Black' 84) $WHITE 70 250 ($W-140) 94
  $y+=90; $n=0
  foreach($s in $steps){ $n++
    $fn=Fnt 'Segoe UI Black' 120; Txt $g ([string]$n) $fn $RED 70 ($y-30)
    $fy=$y; $fy = Wrap $g $s[0] (Fnt 'Segoe UI Black' 54) $WHITE 200 $fy ($W-270) 62
    $fy = Wrap $g $s[1] (Fnt 'Segoe UI' 36) ([System.Drawing.Color]::FromArgb(200,200,205)) 200 ($fy+6) ($W-270) 44
    $y=[Math]::Max($fy,$y+150)+80
  }
  if($note){ Wrap $g $note (Fnt 'Segoe UI' 24) ([System.Drawing.Color]::FromArgb(160,160,166)) 70 ($H-110-110) ($W-140) 30 | Out-Null }
  Footer $g 3 3; $g.Dispose(); SaveJpg $bmp $out; $bmp.Dispose()
}

# Coperta reteta: poza generata, banda sus, titlu pe 2 randuri (al doilea rosu)
function RecipeCover($out,$photo,$tag,$l1,$l2,$dark){
  $img=[System.Drawing.Image]::FromFile($photo); $bmp=New-Object System.Drawing.Bitmap($W,$H); $g=NewG $bmp
  $s=[Math]::Max($W/$img.Width,$H/$img.Height); $iw=[int]($img.Width*$s); $ih=[int]($img.Height*$s)
  $g.DrawImage($img,(New-Object System.Drawing.Rectangle([int](($W-$iw)/2),[int](($H-$ih)/2),$iw,$ih))); $img.Dispose()
  $c1 = if($dark){[System.Drawing.Color]::FromArgb(225,0,0,0)}else{[System.Drawing.Color]::FromArgb(235,255,255,255)}
  $c0 = if($dark){[System.Drawing.Color]::FromArgb(0,0,0,0)}else{[System.Drawing.Color]::FromArgb(0,255,255,255)}
  $gr=New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Object System.Drawing.Point(0,0)),(New-Object System.Drawing.Point(0,520)),$c1,$c0)
  $g.FillRectangle($gr,0,0,$W,520)
  $tc = if($dark){$WHITE}else{$INK}
  Tracked $g 70 70 $tag (Fnt 'Segoe UI Semibold' 28) $RED 4
  $f=Fit $g $l1 'Segoe UI Black' 104 ($W-140); Txt $g $l1 $f $tc 64 112
  $f2=Fit $g $l2 'Segoe UI Black' 104 ($W-140); Txt $g $l2 $f2 $RED 64 (112+[int]($f.Size*1.02))
  Txt $g 'Glisează →' (Fnt 'Segoe UI Semibold' 30) $WHITE ($W-230) ($H-80)
  $g.Dispose(); SaveJpg $bmp $out; $bmp.Dispose()
}

# Slide reteta: ingrediente cu bife + pasi
function RecipeSlide($out,$tag,$title,$ingr,$steps){
  $bmp=New-Object System.Drawing.Bitmap($W,$H); $g=NewG $bmp; $g.Clear($BG)
  Header $g $tag
  $y = Wrap $g $title (Fnt 'Segoe UI Black' 58) $INK 70 200 ($W-140) 66
  $y+=18; RoundRect $g ([System.Drawing.Brushes]::White) 70 $y ($W-140) (70+68*$ingr.Count) 26
  $yy=$y+32; foreach($i in $ingr){ Check $g 100 ($yy+4) 42; Txt $g $i (Fnt 'Segoe UI Semibold' 38) $INK 162 $yy; $yy+=68 }
  $y=$yy+52; Tracked $g 70 $y 'CUM SE FACE' (Fnt 'Segoe UI Semibold' 26) $RED 4; $y+=46; $n=0
  foreach($s in $steps){ $n++; Txt $g "$n." (Fnt 'Segoe UI Black' 44) $RED 70 ($y-4); $y = Wrap $g $s (Fnt 'Segoe UI' 37) $INK 136 $y ($W-206) 46; $y+=20 }
  Footer $g 2 2; $g.Dispose(); SaveJpg $bmp $out; $bmp.Dispose()
}

function Crop45($out,$photo){
  $img=[System.Drawing.Image]::FromFile($photo); $bmp=New-Object System.Drawing.Bitmap($W,$H); $g=NewG $bmp
  $s=[Math]::Max($W/$img.Width,$H/$img.Height); $iw=[int]($img.Width*$s); $ih=[int]($img.Height*$s)
  $g.DrawImage($img,(New-Object System.Drawing.Rectangle([int](($W-$iw)/2),[int](($H-$ih)/2),$iw,$ih))); $img.Dispose()
  $g.Dispose(); SaveJpg $bmp $out; $bmp.Dispose()
}

$ZER='Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată.'

# 4.12 Prime Whey 2 kg (Chocolate Coconut): 390 lei / 66 portii = 5,91 lei
InfoSlide (Join-Path $OUT 'carusel-whey-02.jpg') 'PRIME WHEY · 2 KG' 'Ce primești într-o măsură' (Join-Path $SRC 'whey.jpg') @(
  @('24 g','proteine într-o porție de 30 g'), @('81,5%','proteine la 100 g (vanilie Bourbon)'), @('7 arome','printre ele ciocolată cu cocos'), @('Zer','concentrat proteic din zer')
) @(@('2 kg','un tub'),@('66','de porții'),@('5,91 lei','pe porție')) 'Proteinele contribuie la creșterea masei musculare. Valorile pot varia puțin de la o aromă la alta; cele exacte sunt pe tub.'
HowSlide (Join-Path $OUT 'carusel-whey-03.jpg') 'CUM ÎL FOLOSEȘTI' 'Shake-ul în 20 de secunde' @(
  @('O măsură (30 g)','în shaker, peste 150–200 ml de apă sau lapte.'), @('Agiți 20 de secunde','se dizolvă ușor, fără cocoloașe.'), @('De 1–4 ori pe zi','după antrenament sau între mese, după cât ai nevoie.')
) $ZER

# 8.12 Nitrox 3D: 190 / 25 = 7,60 lei
InfoSlide (Join-Path $OUT 'carusel-nitrox-02.jpg') 'NITROX 3D · 500 G' 'Ce e într-o porție de 20 g' (Join-Path $SRC 'nitrox.jpg') @(
  @('6000 mg','L-citrulină'), @('4420 mg','L-arginină AKG'), @('2000 mg','tri-creatină citrat'), @('200 mg','cafeină')
) @(@('500 g','un tub'),@('25','de porții'),@('7,60 lei','pe porție')) 'Cantitățile sunt din tabelul de pe tub și sunt aceleași la toate cele 4 arome.'
HowSlide (Join-Path $OUT 'carusel-nitrox-03.jpg') 'CUM ÎL FOLOSEȘTI' 'Înainte de prima serie' @(
  @('O porție (20 g)','în 250–300 ml de apă rece.'), @('Cu 20–30 de minute înainte','de antrenament.'), @('Prima dată, jumătate','de porție (10 g), ca să vezi cum îl tolerezi.')
) 'Conține cafeină (200 mg/porție). Nu se recomandă sub 18 ani, femeilor însărcinate sau care alăptează și persoanelor sensibile la cafeină. Nu se combină cu cafea sau băuturi energizante.'

# 10.12 Pure Isolate 2 kg: 510 / 74 = 6,89 lei
InfoSlide (Join-Path $OUT 'carusel-pure-02.jpg') 'PURE ISOLATE · 2 KG' 'Izolat din zer, aproape doar proteină' (Join-Path $SRC 'pure.jpg') @(
  @('23,5 g','proteine într-o porție de 27 g'), @('87%','proteine la 100 g de pudră'), @('0,26 g','carbohidrați pe porție'), @('Digezyme®','complex de enzime, 40,5 mg')
) @(@('2 kg','un tub'),@('74','de porții'),@('6,89 lei','pe porție')) 'Proteinele contribuie la creșterea și la menținerea masei musculare.'
HowSlide (Join-Path $OUT 'carusel-pure-03.jpg') 'CUM ÎL FOLOSEȘTI' 'Shake, ovăz sau clătite' @(
  @('O porție (27 g)','cu apă sau lapte, în shaker.'), @('După antrenament','sau oricând în timpul zilei.'), @('Merge și în bucătărie','în ovăz, iaurt sau aluat de clătite.')
) $ZER

# 14.12 EAA 500 g: 175 / 83 = 2,11 lei
InfoSlide (Join-Path $OUT 'carusel-eaa-02.jpg') 'EAA · 500 G' 'Toți cei 8 aminoacizi esențiali' (Join-Path $SRC 'eaa.jpg') @(
  @('5350 mg','aminoacizi esențiali pe porție'), @('1070 mg','L-leucină pe porție'), @('0 g','zaharuri'), @('21 kcal','într-o porție de 6 g')
) @(@('500 g','un tub'),@('83','de porții'),@('2,11 lei','pe porție')) 'Valorile sunt din tabelul nutrițional de pe tub. Conține fenilalanină.'
HowSlide (Join-Path $OUT 'carusel-eaa-03.jpg') 'CUM ÎL FOLOSEȘTI' 'Două măsuri, apă rece' @(
  @('2 măsuri (6 g)','în cât apă vrei, într-o sticlă sau în shaker.'), @('Înainte sau după sală','cu 30–45 de minute înainte sau imediat după.'), @('De 1–3 ori pe zi','și între mese, dacă ai nevoie.')
) 'Nu se administrează copiilor și femeilor însărcinate sau care alăptează. Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată.'

# 27.12 Cluster Bomb 1 kg: 220 / 33 = 6,67 lei
InfoSlide (Join-Path $OUT 'carusel-cluster-02.jpg') 'CLUSTER BOMB · 1 KG' 'Băutura pentru timpul antrenamentului' (Join-Path $SRC 'cluster.jpg') @(
  @('19,9 g','carbohidrați din Cluster Dextrin™'), @('2400 mg','creatină monohidrată'), @('2400 mg','L-citrulină'), @('0 mg','cafeină')
) @(@('1 kg','un tub'),@('33','de porții'),@('6,67 lei','pe porție')) 'Valorile sunt per porție de 30 g, din tabelul de pe tub. Conține L-fenilalanină.'
HowSlide (Join-Path $OUT 'carusel-cluster-03.jpg') 'CUM ÎL FOLOSEȘTI' 'O sticlă pentru tot antrenamentul' @(
  @('O porție (30 g)','în 300–400 ml de apă.'), @('Bei pe parcursul','antrenamentului, câte o gură între serii.'), @('Fără cafeină','se poate lua și la antrenamentele de seară.')
) $ZER

# Retete (pozele generate se pun in src ca reteta-bulgarasi.jpg si reteta-micdejun.jpg)
if(Test-Path (Join-Path $SRC 'reteta-bulgarasi.jpg')){
  RecipeCover (Join-Path $OUT 'reteta-bulgarasi-01.jpg') (Join-Path $SRC 'reteta-bulgarasi.jpg') 'REȚETĂ DE CRĂCIUN' 'BULGĂRAȘI' 'PROTEICI' $true
  RecipeSlide (Join-Path $OUT 'reteta-bulgarasi-02.jpg') 'REȚETĂ · 12 BUCĂȚI' 'Bulgărași proteici cu ciocolată și cocos' @('60 g fulgi de ovăz, măcinați','1 măsură Prime Whey (30 g), ciocolată','2 linguri unt de arahide','1 lingură cacao + 1 lingură miere','3–4 linguri de lapte','fulgi de cocos, pentru tăvălit') @('Amesteci ovăzul, Prime Whey și cacao într-un bol.','Adaugi untul de arahide, mierea și laptele, lingură cu lingură, până se leagă.','Formezi 12 bile cu mâinile umede și le tăvălești prin cocos.','Le ții 30 de minute la rece. Gata!')
}
if(Test-Path (Join-Path $SRC 'reteta-micdejun.jpg')){
  RecipeCover (Join-Path $OUT 'reteta-micdejun-01.jpg') (Join-Path $SRC 'reteta-micdejun.jpg') 'REȚETĂ · 2 MINUTE' 'MIC DEJUN' 'PROTEIC' $false
  RecipeSlide (Join-Path $OUT 'reteta-micdejun-02.jpg') 'REȚETĂ · 1 PORȚIE' 'Micul dejun de 2 minute' @('2–3 linguri Instant Oat Cream','1 măsură Prime Whey (30 g)','apă fierbinte sau lapte cald','fructe de pădure și fulgi de cocos') @('Pui Instant Oat Cream în bol și torni apa fierbinte sau laptele.','Amesteci 30 de secunde, lași un minut să se îngroașe.','Adaugi Prime Whey și amesteci până devine cremos.','Pui deasupra fructele și cocosul.')
}

# Postarile cu oameni (decupaj 4:5)
foreach($p in @(@('p-creapure','om-creapure'),@('p-recovery','om-recovery'),@('p-combat','om-combat-pro'),@('p-pure','om-pure-isolate'),@('om-mass','om-emperor-mass'),@('om-combat2','om-combat-pro-2'))){
  $f=Join-Path $SRC ($p[0]+'.jpg'); if(Test-Path $f){ Crop45 (Join-Path $OUT ($p[1]+'.jpg')) $f }
}
$LOGO.Dispose()
'gata'
