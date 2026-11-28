Add-Type -AssemblyName System.Drawing
function Save-Jpg($bmp,$path){ $enc=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'}; $p=New-Object System.Drawing.Imaging.EncoderParameters 1; $p.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality,[long]86); $bmp.Save($path,$enc,$p) }
function Crop($src,$dst,$x,$y,$w,$h,$outW){ $i=[System.Drawing.Image]::FromFile($src); $outH=[int]($outW*9/16); $b=New-Object System.Drawing.Bitmap($outW,$outH); $g=[System.Drawing.Graphics]::FromImage($b); $g.InterpolationMode='HighQualityBicubic'; $r1=New-Object System.Drawing.Rectangle(0,0,$outW,$outH); $r2=New-Object System.Drawing.Rectangle($x,$y,$w,$h); $g.DrawImage($i,$r1,$r2,[System.Drawing.GraphicsUnit]::Pixel); Save-Jpg $b $dst; $g.Dispose();$b.Dispose();$i.Dispose() }
function Compose($src,$dst,$bg){ $i=[System.Drawing.Image]::FromFile($src); $W=1600;$H=900; $b=New-Object System.Drawing.Bitmap($W,$H); $g=[System.Drawing.Graphics]::FromImage($b)
 if($bg){ $g.Clear($bg) } else {
 $small=New-Object System.Drawing.Bitmap(32,18); $gs=[System.Drawing.Graphics]::FromImage($small); $gs.InterpolationMode='HighQualityBicubic'; $sh=[int]($i.Width*9/16); $sy=[int](($i.Height-$sh)/2); $iw=$i.Width; $r1=New-Object System.Drawing.Rectangle(0,0,32,18); $r2=New-Object System.Drawing.Rectangle(0,$sy,$iw,$sh); $gs.DrawImage($i,$r1,$r2,[System.Drawing.GraphicsUnit]::Pixel)
 $g.InterpolationMode='HighQualityBilinear'; $bw=$W+80;$bh=$H+80; $r3=New-Object System.Drawing.Rectangle(-40,-40,$bw,$bh); $g.DrawImage($small,$r3) }
 $fw=[int]($i.Width*$H/$i.Height); $g.InterpolationMode='HighQualityBicubic'; $fx=[int](($W-$fw)/2); $r4=New-Object System.Drawing.Rectangle($fx,0,$fw,$H); $g.DrawImage($i,$r4); Save-Jpg $b $dst; $g.Dispose();$b.Dispose();$i.Dispose() }
$d=(Get-Location).Path
Crop "$d\full-sedinta-foto-sala-thermo-core-water-out-2.jpg" "$d\blog-thermo-core-mana-sala-16x9.jpg" 1000 300 1000 562 1280
Compose "$d\full-prime-magneziu-bisglicinat-80-capsule-bucatarie-1.jpg" "$d\blog-magneziu-bisglicinat-bucatarie-16x9.jpg" $null
Compose "$d\full-prime-ashwagandha-ksm-66-80-capsule-bucatarie-1.jpg" "$d\blog-ashwagandha-ksm-66-bucatarie-16x9.jpg" $null
Compose "$d\full-thermo-pack.jpg" "$d\blog-thermo-core-eticheta-16x9.jpg" ([System.Drawing.Color]::White)
Get-ChildItem blog-thermo-core-mana*,blog-magneziu*,blog-ashwagandha*,blog-thermo-core-eticheta* | % { "$($_.Name) $([int]($_.Length/1024)) KB" }
