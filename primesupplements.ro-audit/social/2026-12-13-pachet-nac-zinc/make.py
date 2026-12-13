# Imaginea „Pachet NAC + Zinc” în stilul pachetelor Prime (social/2026-10-pachete-iarna/make.py)
from PIL import Image, ImageDraw, ImageFont, ImageFilter
B='C:/Windows/Fonts/segoeuib.ttf'; SB='C:/Windows/Fonts/seguisb.ttf'
def f(p,s): return ImageFont.truetype(p,s)
def cut(path):
    im=Image.open(path).convert('RGBA'); px=im.load(); w,h=im.size
    # fundal alb -> transparent, prin umplere de la margini (flacoanele sunt negre)
    from collections import deque
    seen=bytearray(w*h); q=deque([(0,0),(w-1,0),(0,h-1),(w-1,h-1)])
    while q:
        x,y=q.popleft()
        if x<0 or y<0 or x>=w or y>=h or seen[y*w+x]: continue
        seen[y*w+x]=1; r,g,b,a=px[x,y]
        if min(r,g,b)<236: continue
        px[x,y]=(r,g,b,0); q.extend(((x+1,y),(x-1,y),(x,y+1),(x,y-1)))
    return im.crop(im.getbbox())
W=1200; C=Image.new('RGB',(W,W),(240,240,240)); d=ImageDraw.Draw(C)
sh=Image.new('L',(W,W),0); ds=ImageDraw.Draw(sh); ds.rectangle([60,840,W-60,872],fill=60); sh=sh.filter(ImageFilter.GaussianBlur(14)); C.paste((205,205,205),(0,0),sh)
cuts=[cut('src/nac.jpg'),cut('src/zinc.jpg')]; slotw=(W-120)//2
for i,im in enumerate(cuts):
    sc=min(600/im.height,(slotw-60)/im.width); im=im.resize((int(im.width*sc),int(im.height*sc)),Image.LANCZOS)
    cx=60+slotw*i+slotw//2; C.paste(im,(cx-im.width//2,860-im.height),im)
badge='-39%'; d.polygon([(80,60),(390,60),(360,210),(60,210)],fill=(236,30,36))
bf=f(B,104); tw=d.textlength(badge,font=bf); d.text((225-tw/2,66),badge,font=bf,fill='white')
pf=f(B,32); t='PACHET PRIME'; tw=d.textlength(t,font=pf); d.text((1140-tw,80),t,font=pf,fill=(26,26,26)); d.rectangle([1140-tw-18,124,1140,130],fill=(236,30,36))
d.rectangle([0,920,W,W],fill=(26,26,26))
tf=f(B,66); t='PACHET NAC + ZINC'; tw=d.textlength(t,font=tf); d.text(((W-tw)/2,950),t,font=tf,fill='white')
sf=f(SB,36); t='NAC 500 mg + Citrat de zinc 40 mg, câte 80 de capsule'; tw=d.textlength(t,font=sf); d.text(((W-tw)/2,1060),t,font=sf,fill=(200,200,200))
C.save('pachet-nac-zinc.jpg',quality=90)
