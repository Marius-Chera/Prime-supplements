"""Reel de probă: Creatină Ready To Go, din filmarea cu Mihai Diaconu (Evo Gym).
Voce temporară (edge-tts, ro-RO-EmilNeural) -> Whisper pentru timpi -> subtitrări corectate
după textul știut -> montaj 1080x1920 cu ffmpeg."""
import asyncio, json, os, re, subprocess, sys, unicodedata
from difflib import SequenceMatcher

W = os.path.dirname(os.path.abspath(__file__))
SRC = r"D:/Prime Supplements/video mihai diaconu evo gym/4K Video 1 Mihai Diaconu.mp4"
FONTS = r"C:/Users/mariu/.ig-studio/fonts"
LOGO = r"D:/Proiecte Claude/Prime Supplements/Prime-supplements/primesupplements.ro-audit/afiliati/tools/logo-white.png"
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(W, "reel-proba.mp4")
FPS = 30
GAP = 0.18
END_CARD = 2.6

# (text pentru voce, text corect pentru subtitrare, cadre: (start, sfârșit, centru x 0..1))
SEGS = [
    ("Ai uitat iar creatina acasă?", "Ai uitat iar creatina acasă?",
     [(10.15, 11.0, 0.50), (18.35, 19.6, 0.65)]),
    ("Ia un plic de Creatină Redi tu Gou.", "Ia un plic de Creatină Ready_To_Go.",
     [(19.7, 21.17, 0.33)]),
    ("Îl torni în apă, amesteci și ești gata de antrenament.",
     "Îl torni în apă, amesteci și ești gata de antrenament.",
     [(21.2, 22.67, 0.48), (22.7, 23.57, 0.48), (23.6, 24.4, 0.60)]),
    ("Creatina crește performanța fizică în cazul unor exerciții succesive, de scurtă durată și intensitate ridicată, la un aport zilnic de trei grame.",
     "Creatina crește performanța fizică în cazul unor exerciții succesive, de scurtă durată și intensitate ridicată, la un aport zilnic de 3 grame.",
     [(2.8, 3.73, 0.54), (3.75, 4.63, 0.60), (11.95, 13.67, 0.50), (6.35, 7.53, 0.50),
      (16.4, 17.3, 0.58), (8.65, 9.3, 0.75), (17.33, 18.3, 0.50), (7.55, 8.63, 0.54)]),
    ("Găsești plicurile pe prime suplements punct ro.", "Găsești plicurile pe primesupplements.ro",
     [(0.0, 1.93, 0.45)]),
]
RED = {"creatina", "creatină", "plic", "ready", "to", "go.", "ready_to_go.", "3", "grame.", "primesupplements.ro",
       "antrenament.", "performanța"}
HOOK = "CREATINA, ÎNTR-UN PLIC"


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode:
        print(r.stderr[-3000:]); raise SystemExit(f"eșuat: {cmd[:6]}")
    return r.stdout


def dur(p):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))


def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in w if unicodedata.category(c) != "Mn"))


async def tts():
    import edge_tts
    for i, (t, _, _) in enumerate(SEGS):
        await edge_tts.Communicate(t, "ro-RO-EmilNeural", rate="+6%").save(os.path.join(W, f"vo{i}.mp3"))


def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def main():
    asyncio.run(tts())
    vod = [dur(os.path.join(W, f"vo{i}.mp3")) for i in range(len(SEGS))]
    starts, t = [], 0.25
    for i, d in enumerate(vod):
        starts.append(t); t += d + GAP
    seg_len = [vod[i] + GAP for i in range(len(SEGS))]
    seg_len[0] += 0.25
    total = sum(seg_len) + END_CARD

    # voce cap la cap, cu pauzele, apoi Whisper pe tot
    parts, flt = [], []
    for i in range(len(SEGS)):
        parts += ["-i", os.path.join(W, f"vo{i}.mp3")]
        flt.append(f"[{i}]adelay={int(starts[i]*1000)}|{int(starts[i]*1000)},apad[a{i}]")
    mix = "".join(f"[a{i}]" for i in range(len(SEGS)))
    vo_wav = os.path.join(W, "vo.wav")
    run(["ffmpeg", "-y", "-v", "error", *parts, "-filter_complex",
         ";".join(flt) + f";{mix}amix=inputs={len(SEGS)}:normalize=0,atrim=0:{total:.3f}[o]",
         "-map", "[o]", "-ar", "48000", "-ac", "2", vo_wav])

    from faster_whisper import WhisperModel
    model = WhisperModel("small", device="cpu", compute_type="int8",
                         download_root=r"C:/Users/mariu/.ig-studio/models")
    import numpy as np  # sunetul decodat cu ffmpeg (PyAV din venv nu e compatibil)
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", vo_wav, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    segs, _ = model.transcribe(np.frombuffer(pcm, np.float32), language="ro", word_timestamps=True, vad_filter=True)
    heard = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
    json.dump(heard, open(os.path.join(W, "whisper.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("Whisper a auzit:", " ".join(h[0] for h in heard))

    # textul corect, cu timpii lui Whisper (aliniere pe cuvinte)
    known = [w for _, cap, _ in SEGS for w in cap.split()]
    seg_of = [i for i, (_, cap, _) in enumerate(SEGS) for _ in cap.split()]
    times = [None] * len(known)
    sm = SequenceMatcher(None, [norm(w) for w in known], [norm(h[0]) for h in heard], autojunk=False)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            times[a + k] = (heard[b + k][1], heard[b + k][2])
    matched = sum(1 for x in times if x)
    for i in range(len(known)):  # cuvintele neauzite: interpolate în segmentul lor
        if times[i] is None:
            s = seg_of[i]
            prev = next((times[j][1] for j in range(i - 1, -1, -1) if times[j] and seg_of[j] == s), starts[s])
            nxt = next((times[j][0] for j in range(i + 1, len(known)) if times[j] and seg_of[j] == s), starts[s] + vod[s])
            gapn = next((j for j in range(i, len(known)) if times[j] or seg_of[j] != s), len(known)) - i
            step = (nxt - prev) / (gapn + 1)
            times[i] = (prev + step * 0.5, prev + step)
    print(f"Cuvinte potrivite cu Whisper: {matched}/{len(known)}")

    # subtitrări: câte 2-3 cuvinte pe card, în interiorul aceluiași segment
    cards, cur = [], []
    for i, w in enumerate(known):
        cur.append(i)
        txt = " ".join(known[j] for j in cur).replace("_", " ")
        last = i == len(known) - 1 or seg_of[i + 1] != seg_of[i]
        if len(cur) == 3 or len(txt) > 16 or last or w.endswith((",", ".", "?")):
            cards.append(cur); cur = []
    ev = []
    for n, c in enumerate(cards):
        st = times[c[0]][0]
        en = times[c[-1]][1] + 0.12
        if n + 1 < len(cards):
            en = min(max(en, st + 0.35), times[cards[n + 1][0]][0])
        words = []
        for j in c:
            w = known[j].upper().replace("_", " ")
            words.append(r"{\c&H241EEC&}" + w + r"{\c&HFFFFFF&}" if known[j].lower() in RED else w)
        ev.append(f"Dialogue: 0,{ts(st)},{ts(en)},Cap,,0,0,0,,{' '.join(words)}")

    hook_end = starts[2]
    card_t = sum(seg_len)
    ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Poppins Prime,96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,7,2,2,70,70,600,1
Style: Hook,Poppins Prime,82,&H00FFFFFF,&H00FFFFFF,&H00241EEC,&H00241EEC,-1,0,0,0,100,100,1,0,3,22,0,8,80,80,250,1
Style: End,Poppins Prime,64,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,1,0,1,0,0,5,60,60,0,1
Style: Url,Poppins Prime,56,&H00FFFFFF,&H00FFFFFF,&H00241EEC,&H00241EEC,-1,0,0,0,100,100,1,0,3,16,0,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 1,{ts(0)},{ts(hook_end)},Hook,,0,0,0,,{{\\fad(0,150)}}{HOOK}
""" + "\n".join(ev) + f"""
Dialogue: 1,{ts(card_t + 0.15)},{ts(total)},End,,0,0,0,,{{\\pos(540,1080)\\fad(250,0)}}CREATINĂ READY TO GO
Dialogue: 1,{ts(card_t + 0.15)},{ts(total)},End,,0,0,0,,{{\\pos(540,1165)\\fs46\\b0\\fad(250,0)}}plicuri efervescente 10 g
Dialogue: 1,{ts(card_t + 0.35)},{ts(total)},Url,,0,0,0,,{{\\pos(540,1290)\\fad(250,0)}}PRIMESUPPLEMENTS.RO
"""
    open(os.path.join(W, "subs.ass"), "w", encoding="utf-8").write(ass)

    # cadrele: tăiate 9:16 din 4K, potrivite pe lungimea fiecărei fraze
    clips = []
    for i, (_, _, shots) in enumerate(SEGS):
        each = seg_len[i] / len(shots)
        for k, (a, b, cx) in enumerate(shots):
            have = b - a - 0.04
            speed = min(1.0, have / each)  # mai lent dacă cadrul e prea scurt
            src_len = each * speed
            x = int(min(max(cx * 3840 - 607.5, 0), 3840 - 1215))
            p = os.path.join(W, f"c{i}_{k}.mp4")
            run(["ffmpeg", "-y", "-v", "error", "-ss", f"{a:.3f}", "-t", f"{src_len + 0.05:.3f}", "-i", SRC,
                 "-vf", f"crop=1215:2160:{x}:0,scale=1080:1920:flags=lanczos,setpts=PTS/{speed:.4f},fps={FPS},trim=duration={each:.4f},setpts=PTS-STARTPTS",
                 "-an", "-c:v", "libx264", "-crf", "16", "-preset", "fast", "-pix_fmt", "yuv420p", p])
            clips.append(p)
    endc = os.path.join(W, "end.mp4")
    run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", f"color=black:s=1080x1920:r={FPS}:d={END_CARD}",
         "-loop", "1", "-t", f"{END_CARD}", "-i", LOGO, "-filter_complex",
         "[1]scale=760:-1,format=rgba,fade=in:st=0:d=0.3:alpha=1[l];[0][l]overlay=(W-w)/2:700",
         "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", endc])
    clips.append(endc)
    lst = os.path.join(W, "lista.txt")
    open(lst, "w", encoding="utf-8").write("".join(f"file '{c}'\n" for c in clips))
    vid = os.path.join(W, "video.mp4")
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", vid])

    # final: subtitrări + voce la -14 LUFS + muzica originală jos, coborâtă sub voce
    subs = os.path.join(W, "subs.ass").replace("\\", "/").replace(":", "\\:")
    fdir = FONTS.replace(":", "\\:")
    afl = (f"[1]loudnorm=I=-14:TP=-1.5:LRA=11,asplit=2[vo][sc];"
           f"[2]atrim=0:{total:.3f},asetpts=PTS-STARTPTS,volume=-17dB,afade=t=out:st={total-1.6:.2f}:d=1.6[bed];"
           f"[bed][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[duck];"
           f"[vo][duck]amix=inputs=2:normalize=0,alimiter=limit=0.89[a]")
    for out, amap in ((OUT, "[a]"), (OUT.replace(".mp4", "-doar-voce.mp4"), "[vo2]")):
        fc = f"[0]subtitles='{subs}':fontsdir='{fdir}'[v];" + (afl if amap == "[a]" else
             "[1]loudnorm=I=-14:TP=-1.5:LRA=11[vo2]")
        ins = ["-i", vid, "-i", vo_wav] + (["-i", SRC] if amap == "[a]" else [])
        run(["ffmpeg", "-y", "-v", "error", *ins, "-filter_complex", fc, "-map", "[v]", "-map", amap,
             "-c:v", "libx264", "-crf", "19", "-preset", "slow", "-profile:v", "high", "-pix_fmt", "yuv420p",
             "-r", str(FPS), "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart",
             "-t", f"{total:.3f}", out])
    print(f"Gata: {OUT} ({total:.1f} s)")


if __name__ == "__main__":
    main()
