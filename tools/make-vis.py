"""以物理近似方式合成胸部 X 光與超音波的模擬影像,輸出到 assets/vis/。
   X 光:把軟組織、肺內空氣、骨骼、心臟與血管的「厚度」相加後做指數衰減。
   超音波:先畫回音強度圖,再乘上極座標(或線性探頭)散斑雜訊,最後做對數壓縮。
   全部是合成的示意影像,不是真實病人影像。用法: python tools/make-vis.py  (需 Pillow、numpy)"""
import os, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'vis'); os.makedirs(OUT, exist_ok=True)

class Cv:
    """灰階畫布:畫完轉成 0..1 的陣列並可模糊"""
    def __init__(s, w, h): s.im = Image.new('L', (w, h), 0); s.d = ImageDraw.Draw(s.im)
    def poly(s, pts, v=255): s.d.polygon(pts, fill=v); return s
    def ell(s, cx, cy, rx, ry, v=255): s.d.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=v); return s
    def line(s, pts, w, v=255): s.d.line(pts, fill=v, width=w, joint='curve'); return s
    def arr(s, blur=0): im = s.im.filter(ImageFilter.GaussianBlur(blur)) if blur else s.im; return np.asarray(im, dtype=np.float32) / 255.0
def curve(pts, n=40):
    """Catmull-Rom 平滑曲線"""
    p = [pts[0]] + list(pts) + [pts[-1]]; out = []
    for i in range(1, len(p) - 2):
        for k in range(n):
            t = k / n; a, b, c, d = p[i - 1], p[i], p[i + 1], p[i + 2]
            out.append(tuple(0.5 * ((2 * b[j]) + (-a[j] + c[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (-a[j] + 3 * b[j] - 3 * c[j] + d[j]) * t ** 3) for j in (0, 1)))
    out.append(pts[-1]); return out
def font(sz):
    for f in ('arialbd.ttf', 'arial.ttf', 'DejaVuSans-Bold.ttf'):
        try: return ImageFont.truetype(f, sz)
        except Exception: pass
    return ImageFont.load_default()

# ───────────────────────── 胸部 X 光 ─────────────────────────
def cxr(name, wide=False, free=False, seed=1):
    W, H = 800, 900; rs = np.random.RandomState(seed)
    xx = np.tile(np.arange(W, dtype=np.float32), (H, 1)); yy = np.tile(np.arange(H, dtype=np.float32)[:, None], (1, W))
    body = Cv(W, H).poly([(325, 0), (475, 0), (486, 58), (690, 104), (790, 190), (800, 900), (0, 900), (10, 190), (110, 104), (314, 58)]).arr(14)
    chord = np.sqrt(np.clip(1 - ((xx - 400) / 440) ** 2, 0, 1))
    soft = body * (0.20 + 0.62 * chord) * (0.80 + 0.20 * np.clip((yy - 40) / 260, 0, 1))
    # 肺野(右肺在畫面左側)
    domeR = curve([(108, 706), (150, 660), (235, 612), (310, 618), (362, 664)], 30)
    domeL = curve([(440, 700), (500, 652), (575, 632), (650, 668), (694, 730)], 30)
    lungR = [(352, 128), (310, 96), (250, 104), (190, 170), (140, 300), (112, 460), (104, 620)] + domeR + [(364, 520), (360, 300)]
    lungL = [(448, 128), (490, 96), (550, 104), (610, 170), (660, 300), (688, 460), (696, 640)] + domeL[::-1] + [(438, 520), (440, 300)]
    lm = Cv(W, H).poly(curve(lungR[:7], 12) + domeR + [(364, 520), (360, 300)]).poly(curve(lungL[:7], 12) + domeL[::-1] + [(438, 520), (440, 300)])
    lung = lm.arr(9); lungsoft = lm.arr(26)
    air = lung * (0.50 + 0.50 * lungsoft) * 0.76 * (0.45 + 0.55 * chord)
    airu = air * (soft / np.maximum(soft, 1e-3)).clip(0, 1); att = soft - airu
    # 縱膈、心臟、主動脈弓
    med = Cv(W, H).poly([(372, 0), (430, 0), (436, 330), (446, 900), (356, 900), (366, 330)])
    if wide: med.poly(curve([(372, 110), (318, 170), (300, 260), (318, 350), (366, 400), (440, 400), (500, 350), (520, 260), (498, 170), (440, 110)], 14))
    medA = med.arr(15) * (0.15 if not wide else 0.19)
    heart = Cv(W, H).poly(curve([(352, 400), (334, 470), (330, 560), (346, 650), (420, 690), (540, 692), (600, 660), (604, 600), (580, 520), (536, 440), (486, 392), (440, 372), (392, 380), (352, 400)], 14))
    hA = heart.arr(8); att += np.maximum(medA, hA * 0.24) + airu * hA * 0.72
    knob = Cv(W, H).ell(462 if not wide else 486, 262, 30 if not wide else 52, 36 if not wide else 66).ell(462, 345, 26, 30)
    att += knob.arr(8) * (0.20 if not wide else 0.24)
    # 肺門與肺血管:由肺門向外分支變細
    ves = Cv(W, H)
    def branch(x, y, ang, ln, wd, depth):
        if depth == 0 or wd < 1: return
        x2, y2 = x + ln * math.cos(ang), y + ln * math.sin(ang)
        ves.line([(x, y), (x2, y2)], int(round(wd)), 255)
        n = 2 if rs.rand() < 0.85 else 3
        for _ in range(n): branch(x2, y2, ang + rs.uniform(-0.5, 0.5), ln * rs.uniform(0.62, 0.8), wd * 0.62, depth - 1)
    for hx, hy, base in ((338, 410, math.pi), (470, 388, 0.0)):
        for a in (-1.15, -0.6, -0.15, 0.3, 0.75, 1.15): branch(hx, hy, base + (a if base == 0 else -a), rs.uniform(52, 74), 10, 6)
    att += ves.arr(2.4) * lung * 0.15 + ves.arr(7) * lung * 0.07 + Cv(W, H).ell(338, 410, 26, 46).ell(470, 388, 24, 42).arr(13) * 0.13
    # 氣管與主支氣管
    tr = Cv(W, H).line([(400, 0), (400, 300)], 26).line([(400, 296), (356, 352)], 17).line([(400, 296), (452, 342)], 17)
    att -= tr.arr(5) * 0.10
    # 骨骼:肋骨有較亮的皮質邊緣
    bone = np.zeros((H, W), np.float32)
    def rib(pts, w, k):
        a = Cv(W, H).line(pts, w).arr(1.3); b = Cv(W, H).line(pts, max(1, w - 6)).arr(1.3)
        return a * k - b * k * 0.55
    for i in range(10):
        y0 = 104 + i * 54
        for sgn in (-1, 1):
            pts = [(400 + sgn * (26 + 300 * t ** 0.85), y0 - 22 * math.sin(math.pi * min(1, t * 1.25)) + 92 * t ** 2.2) for t in np.linspace(0, 1, 26)]
            bone += rib(pts, 14, 0.105)
    for i in range(7):
        y0 = 250 + i * 62
        for sgn in (-1, 1):
            pts = [(400 + sgn * (300 - 190 * t), y0 + 96 * t ** 1.3) for t in np.linspace(0, 1, 14)]
            bone += rib(pts, 17, 0.04)
    for sgn in (-1, 1):
        bone += rib(curve([(400 + sgn * 34, 150), (400 + sgn * 150, 132), (400 + sgn * 330, 92)], 10), 20, 0.12)
        bone += Cv(W, H).poly([(400 + sgn * 250, 120), (400 + sgn * 330, 130), (400 + sgn * 310, 420), (400 + sgn * 262, 380)]).arr(5) * 0.045
        bone += Cv(W, H).ell(400 + sgn * 372, 150, 46, 50).arr(5) * 0.14
    sp = Cv(W, H)
    for i in range(19):
        y = 20 + i * 47; sp.poly([(376, y), (424, y), (426, y + 39), (374, y + 39)], 150); sp.ell(382, y + 20, 6, 9, 255); sp.ell(418, y + 20, 6, 9, 255); sp.line([(400, y + 8), (400, y + 34)], 5, 255)
    bone += sp.arr(2.4) * 0.085
    att += bone * body
    # 胃泡與橫膈下游離氣體
    att -= Cv(W, H).poly(curve([(505, 668), (560, 650), (625, 672), (632, 700), (560, 708), (500, 696), (505, 668)], 10)).arr(4) * 0.30
    if free:
        up = [(x, y + 5) for x, y in domeR[4:-6]]; lo = [(x, y + 5 + 15 * math.sin(math.pi * i / (len(up) - 1)) ** 0.8) for i, (x, y) in enumerate(domeR[4:-6])]
        att -= Cv(W, H).poly(up + lo[::-1]).arr(1.8) * 0.5
    att = np.clip(att, 0.02, None)
    att *= 1 + 0.05 * np.asarray(Image.fromarray(rs.normal(0, 1, (12, 10)).astype(np.float32)).resize((W, H), Image.BICUBIC))
    img = 1 - np.exp(-1.45 * att)
    img = np.clip((img - 0.04) / 0.80, 0, 1) ** 1.25
    img += rs.normal(0, 0.016, img.shape).astype(np.float32)
    im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7)).filter(ImageFilter.UnsharpMask(radius=6, percent=60, threshold=0))
    d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 10), fill=0); d.rectangle((0, H - 10, W, H), fill=0); d.rectangle((0, 0, 8, H), fill=0); d.rectangle((W - 8, 0, W, H), fill=0)
    d.text((700, 30), 'L', fill=245, font=font(46)); d.text((22, H - 40), 'PA  ERECT   SIM', fill=200, font=font(18))
    im.save(os.path.join(OUT, name + '.jpg'), quality=88)

# ───────────────────────── 腹部 X 光(仰臥) ─────────────────────────
def kub(name, seed=7):
    W, H = 800, 960; rs = np.random.RandomState(seed); M = 400
    xx = np.tile(np.arange(W, dtype=np.float32), (H, 1)); yy = np.tile(np.arange(H, dtype=np.float32)[:, None], (1, W))
    body = Cv(W, H).poly(curve([(70, 0), (56, 200), (74, 420), (40, 620), (30, 960), (770, 960), (760, 620), (726, 420), (744, 200), (730, 0), (70, 0)], 8)).arr(12)
    chord = np.sqrt(np.clip(1 - ((xx - M) / 420) ** 2, 0, 1))
    att = body * (0.44 + 0.30 * chord)
    def mir(pts, sgn): return [(M + sgn * (x - M), y) for x, y in pts]
    # 肺底(橫膈上方)與上腹臟器陰影
    att -= Cv(W, H).poly(curve([(90, 0), (100, 60), (230, 30), (330, 0)], 8) + [(90, 0)]).poly(curve([(470, 0), (570, 40), (700, 70), (712, 0)], 8) + [(470, 0)]).arr(10) * 0.26
    att += Cv(W, H).poly(curve([(92, 70), (240, 40), (380, 70), (350, 200), (240, 270), (120, 300), (88, 200), (92, 70)], 8)).arr(22) * 0.07      # 肝
    att += Cv(W, H).poly(curve([(640, 110), (708, 150), (700, 250), (650, 270), (624, 190), (640, 110)], 8)).arr(18) * 0.05                       # 脾
    for sgn, ky in ((-1, 300), (1, 280)): att += Cv(W, H).ell(M + sgn * 150, ky, 48, 86).arr(14) * 0.05                                           # 腎
    for sgn in (-1, 1):                                                                                                                             # 腰大肌與腹膜外脂肪線
        att += Cv(W, H).poly(mir([(440, 150), (470, 150), (560, 560), (486, 560)], sgn)).arr(9) * 0.06
        att -= Cv(W, H).line(curve(mir([(716, 150), (700, 330), (720, 470)], sgn), 8), 5).arr(3) * 0.06
    bone = np.zeros((H, W), np.float32)
    def cort(cv_fn, k, edge=5, blur=1.6):
        a = cv_fn(0).arr(blur); b = cv_fn(edge).arr(blur); return a * k * 1.25 - b * k * 0.35
    # 下肋骨
    for i in range(5):
        y0 = 20 + i * 52
        for sgn in (-1, 1):
            pts = [(M + sgn * (40 + 290 * t ** 0.9), y0 - 14 * math.sin(math.pi * min(1, t * 1.3)) + (70 + 14 * i) * t ** 2) for t in np.linspace(0, 1 - 0.1 * i, 22)]
            bone += Cv(W, H).line(pts, 13).arr(1.4) * 0.12 - Cv(W, H).line(pts, 7).arr(1.4) * 0.05
    # 腰椎:椎體(腰部內凹)、椎弓根、棘突、橫突
    for i, yc in enumerate((36, 112, 190, 268, 348, 430, 512)):
        hw = 44 + i * 2.5; hh = 31
        fn = lambda e, hw=hw, yc=yc, hh=hh: Cv(W, H).poly(curve([(M - hw + e, yc - hh + e), (M + hw - e, yc - hh + e), (M + hw - 6 - e, yc), (M + hw - e, yc + hh - e), (M - hw + e, yc + hh - e), (M - hw + 6 + e, yc), (M - hw + e, yc - hh + e)], 5))
        bone += cort(fn, 0.17, 6)
        for sgn in (-1, 1):
            bone += Cv(W, H).ell(M + sgn * (hw - 14), yc - 6, 9, 13).arr(1.5) * 0.10 - Cv(W, H).ell(M + sgn * (hw - 14), yc - 6, 5, 8).arr(1.5) * 0.05
            if i >= 2: bone += Cv(W, H).poly([(M + sgn * hw, yc - 12), (M + sgn * (hw + 44), yc - 6), (M + sgn * (hw + 46), yc + 6), (M + sgn * hw, yc + 10)]).arr(2.2) * 0.06
        bone += Cv(W, H).poly([(M - 5, yc - 4), (M + 5, yc - 4), (M + 3, yc + 30), (M - 3, yc + 30)]).arr(1.6) * 0.07
    # 薦椎、尾椎
    bone += cort(lambda e: Cv(W, H).poly(curve([(M - 92 + e, 548 + e), (M + 92 - e, 548 + e), (M + 60 - e, 640), (M + 22, 716 - e), (M - 22, 716 - e), (M - 60 + e, 640), (M - 92 + e, 548 + e)], 6)), 0.13, 7, 2.2)
    for k in range(4):
        for sgn in (-1, 1): bone -= Cv(W, H).ell(M + sgn * (36 - k * 5), 580 + k * 34, 9, 7).arr(2) * 0.045                                    # 薦孔
    bone += Cv(W, H).poly([(M - 12, 716), (M + 12, 716), (M + 5, 770), (M - 5, 770)]).arr(2) * 0.07
    for sgn in (-1, 1):
        # 髂骨翼、髖臼、恥骨與坐骨、股骨
        wing = lambda e, sgn=sgn: Cv(W, H).poly(curve(mir([(486 + e, 556), (520, 470 + e), (610, 438 + e), (700 - e, 470), (722 - e, 560), (690 - e, 660), (640, 720 - e), (590, 700), (540, 640), (500, 610), (486 + e, 556)], sgn), 7))
        bone += cort(wing, 0.115, 8, 2.4)
        bone -= Cv(W, H).line(curve(mir([(484, 556), (494, 600), (510, 648)], sgn), 6), 4).arr(1.6) * 0.07                                      # 薦髂關節
        ring = lambda e, sgn=sgn: Cv(W, H).poly(curve(mir([(404 + e, 812 + e), (470, 780 + e), (560, 730 + e), (640 - e, 720), (650 - e, 800), (600, 880), (560, 936 - e), (480, 944 - e), (420, 900), (404 + e, 860), (404 + e, 812 + e)], sgn), 7))
        bone += cort(ring, 0.13, 8, 2.2)
        bone -= Cv(W, H).poly(curve(mir([(440, 852), (500, 812), (552, 836), (540, 896), (480, 912), (440, 852)], sgn), 7)).arr(3) * 0.15      # 閉孔
        bone += cort(lambda e, sgn=sgn: Cv(W, H).ell(M + sgn * 252, 770, 54 - e, 54 - e), 0.14, 7, 2)                                          # 股骨頭
        bone += cort(lambda e, sgn=sgn: Cv(W, H).poly(mir([(690 + e, 760), (760, 800 + e), (800, 830), (800, 960), (700 + e, 960), (706 + e, 880), (672 + e, 820)], sgn)), 0.15, 9, 2.4)
        bone -= Cv(W, H).line(curve(mir([(606, 728), (630, 700), (680, 706), (706, 742)], sgn), 6), 4).arr(1.8) * 0.05                          # 髖關節間隙
    bone -= Cv(W, H).line([(M, 806), (M, 870)], 5).arr(1.6) * 0.09                                                                             # 恥骨聯合
    att += bone * body
    # 腸氣:結腸呈結腸袋狀、小腸少量、胃泡;盲腸與直腸有糞便
    gas = Cv(W, H)
    def colon(path, r0, gap=0.25):
        pts = curve(path, 9)
        for i in range(0, len(pts), 5):
            if rs.rand() < gap: continue
            x, y = pts[i]; gas.ell(x + rs.uniform(-6, 6), y + rs.uniform(-6, 6), r0 * rs.uniform(0.7, 1.15), r0 * rs.uniform(0.6, 1.0), int(rs.uniform(150, 255)))
    colon([(150, 640), (140, 520), (150, 400), (178, 300), (240, 262)], 34, 0.15)             # 升結腸、肝彎
    colon([(240, 262), (330, 300), (430, 316), (540, 290), (620, 236)], 32, 0.2)            # 橫結腸
    colon([(620, 236), (654, 330), (650, 460), (640, 580), (600, 660)], 24, 0.35)            # 降結腸
    colon([(600, 660), (520, 720), (440, 740), (400, 790)], 26, 0.3)                         # 乙狀結腸、直腸
    for _ in range(12): gas.ell(rs.uniform(250, 550), rs.uniform(350, 620), rs.uniform(10, 26), rs.uniform(8, 16), int(rs.uniform(110, 210)))   # 小腸
    gas.poly(curve([(520, 150), (580, 120), (650, 140), (640, 190), (570, 200), (520, 150)], 8), 230)                                         # 胃泡
    g = gas.arr(5); haus = 0.75 + 0.25 * np.sin(yy / 9.0 + xx / 23.0) * np.sin(xx / 11.0)
    att -= g * haus * 0.46
    stool = np.asarray(Image.fromarray(rs.normal(0, 1, (H // 16, W // 16)).astype(np.float32)).resize((W, H), Image.BICUBIC))
    att += Cv(W, H).ell(150, 610, 46, 60).ell(410, 800, 50, 44).arr(12) * (0.10 + 0.07 * stool)
    att *= 1 + 0.04 * np.asarray(Image.fromarray(rs.normal(0, 1, (12, 10)).astype(np.float32)).resize((W, H), Image.BICUBIC))
    img = 1 - np.exp(-1.5 * np.clip(att, 0.02, None))
    img = np.clip((img - 0.34) / 0.50, 0, 1) ** 1.3 + rs.normal(0, 0.016, (H, W)).astype(np.float32)
    im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8)).filter(ImageFilter.UnsharpMask(radius=6, percent=70, threshold=0))
    d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 8), fill=0); d.rectangle((0, H - 8, W, H), fill=0); d.rectangle((0, 0, 8, H), fill=0); d.rectangle((W - 8, 0, W, H), fill=0)
    d.text((726, 26), 'L', fill=245, font=font(46)); d.text((22, H - 38), 'KUB  SUPINE   SIM', fill=210, font=font(18))
    im.save(os.path.join(OUT, name + '.jpg'), quality=88)

# ───────────────────────── 超音波 ─────────────────────────
def speckle(h, w, rs, lat=3.6, ax=2.0):
    """複數高斯場的振幅(Rayleigh 散斑),橫向相關長度大於軸向"""
    def f():
        a = rs.normal(0, 1, (int(h / ax), int(w / lat))).astype(np.float32)
        return np.asarray(Image.fromarray(a).resize((w, h), Image.BICUBIC))
    s = np.hypot(f(), f()); s = s / s.mean()
    lo = np.asarray(Image.fromarray(rs.normal(0, 1, (max(2, h // 40), max(2, w // 40))).astype(np.float32)).resize((w, h), Image.BICUBIC))
    return s * np.exp(0.22 * lo)
def compress(I, dr=52.0): return np.clip((20 * np.log10(np.maximum(I, 1e-6)) + dr) / dr, 0, 1)
def finish(img, name, label, W, H, mask=None):
    if mask is not None: img = img * mask
    im = Image.fromarray((np.clip(img, 0, 1) ** 1.15 * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.9))
    d = ImageDraw.Draw(im)
    for i in range(1, 8): d.line([(W - 12, i * H / 8), (W - 4, i * H / 8)], fill=170, width=1)
    d.text((12, H - 26), label + '   SIM', fill=190, font=font(15)); d.ellipse((14, 12, 26, 24), fill=220)
    im.save(os.path.join(OUT, name + '.jpg'), quality=88)
def sector(E, name, label, apex=(320, -60), half=0.62, r0=70, r1=560, rs=None, tgc=0.0010):
    """把回音強度圖 E 乘上極座標散斑,做成扇形影像"""
    H, W = E.shape; rs = rs or np.random.RandomState(3)
    xx = np.tile(np.arange(W, dtype=np.float32), (H, 1)) - apex[0]; yy = np.tile(np.arange(H, dtype=np.float32)[:, None], (1, W)) - apex[1]
    r = np.hypot(xx, yy); th = np.arctan2(xx, yy)
    NR, NT = 620, 300; sp = speckle(NR, NT, rs, lat=2.6, ax=2.0)
    ri = np.clip(((r - r0) / (r1 - r0) * (NR - 1)), 0, NR - 1).astype(int); ti = np.clip(((th + half) / (2 * half) * (NT - 1)), 0, NT - 1).astype(int)
    I = E * sp[ri, ti] * np.exp(-tgc * (r - r0)) * (1 + 0.5 * np.exp(-(r - r0) / 16.0))
    m = ((r >= r0) & (r <= r1) & (np.abs(th) <= half)).astype(np.float32)
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)), dtype=np.float32) / 255
    finish(compress(I), name, label, W, H, m)

AN, BLOOD, MUS, LIV, FAT, BR = 0.004, 0.006, 0.05, 0.10, 0.34, 1.0
def comp(W, H, base):
    return np.full((H, W), base, np.float32)
def put(E, cv_arr, val):
    return E * (1 - cv_arr) + val * cv_arr

def us_kidney(name, hydro=False, fluid=False, side='L', seed=5):
    """上腹冠狀切面:肝/脾 + 腎臟。hydro = 集尿系統擴張;fluid = 肝腎間游離液體"""
    W, H = 640, 520; rs = np.random.RandomState(seed)
    E = comp(W, H, LIV * 0.9)
    E = put(E, Cv(W, H).poly([(0, 0), (W, 0), (W, 96), (0, 112)]).arr(3), FAT * 0.5)               # 皮下與腹壁
    for y in (78, 100): E = put(E, Cv(W, H).line(curve([(0, y + 14), (320, y), (W, y + 8)], 8), 3).arr(1.2), 0.8)
    liv = Cv(W, H).poly(curve([(40, 120), (300, 108), (600, 120), (640, 250), (560, 330), (420, 300), (300, 262), (150, 300), (30, 330), (40, 120)], 10)).arr(4)
    E = put(E, liv, LIV * (1.0 if side == 'R' else 0.8))
    for _ in range(9):                                                                           # 肝內血管
        x, y = rs.uniform(90, 560), rs.uniform(140, 250); E = put(E, Cv(W, H).ell(x, y, rs.uniform(5, 12), rs.uniform(3, 6)).arr(1.5), AN)
    K = (330, 330)
    kid = lambda sx, sy: Cv(W, H).ell(K[0], K[1], sx, sy)
    rot = lambda cv: np.asarray(cv.im.rotate(14, resample=Image.BICUBIC, center=K).filter(ImageFilter.GaussianBlur(2.2)), dtype=np.float32) / 255
    E = put(E, rot(kid(201, 82)), FAT * 0.9)                                                      # 腎周脂肪與包膜
    E = put(E, rot(kid(196, 78)), MUS * 0.85)                                                     # 皮質
    pyr = Cv(W, H)
    for a in np.linspace(0.2, 2 * math.pi, 9): pyr.ell(K[0] + 136 * math.cos(a), K[1] + 46 * math.sin(a), 22, 15)
    E = put(E, rot(pyr), MUS * 0.42)                                                              # 髓質錐體
    sn = Cv(W, H)
    for dx, dy, rx, ry in ((0, 0, 84, 24), (-70, -6, 40, 20), (66, 6, 44, 22), (-26, 12, 46, 18), (30, -12, 44, 18), (-104, 2, 22, 13), (104, 0, 22, 13)): sn.ell(K[0] + dx, K[1] + dy, rx, ry)
    E = put(E, rot(sn), FAT * 0.95)                                                               # 腎竇
    if hydro:
        c = Cv(W, H).ell(K[0], K[1], 62, 16)
        for dx, dy in ((-88, -6), (-52, 12), (40, 14), (86, 0), (0, -14)): c.ell(K[0] + dx, K[1] + dy, 24, 14); c.line([(K[0], K[1]), (K[0] + dx, K[1] + dy)], 12)
        E = put(E, rot(c), AN)
    if fluid:
        f = Cv(W, H).poly(curve([(96, 276), (220, 244), (360, 240), (500, 262), (560, 300), (500, 280), (360, 262), (220, 268), (110, 296), (96, 276)], 10)).arr(2)
        E = put(E, f, AN)
    E = put(E, Cv(W, H).line(curve([(40, 470), (200, 440), (420, 446), (620, 480)], 10), 7).arr(2), 0.9)   # 橫膈/後腹壁
    E = put(E, Cv(W, H).poly([(0, 470), (200, 446), (420, 452), (640, 486), (640, 520), (0, 520)]).arr(4), MUS * 0.5)
    sector(E, name, 'C5-1  ABD  15cm', rs=rs)

def us_heart(name, seed=11):
    """心臟胸骨旁長軸(舒張期):主動脈根部擴大,左心室後方少量心包膜積液。
       16 cm 深度,約 3.1 px/mm:心肌厚約 11 mm、左心室內徑約 48 mm、主動脈根部約 46 mm。"""
    W, H = 640, 520; rs = np.random.RandomState(seed)
    MYO, ENDO = MUS * 2.3, BR * 0.30
    E = comp(W, H, 0.03)
    # 胸壁:皮下脂肪、胸肌紋理
    E = put(E, Cv(W, H).poly([(0, 0), (W, 0), (W, 66), (0, 70)]).arr(3), FAT * 0.35)
    for y in (22, 34, 47, 58): E = put(E, Cv(W, H).line(curve([(180, y + 3), (320, y), (460, y + 2)], 6), 2).arr(1.1), 0.45)
    E = put(E, Cv(W, H).line(curve([(120, 72), (320, 66), (520, 72)], 8), 4).arr(1.4), BR * 0.6)
    # 心包膜後方:肺造成的高回音與混響
    E = put(E, Cv(W, H).poly(curve([(20, 404), (200, 412), (330, 398), (430, 384), (520, 420), (640, 446), (640, 520), (0, 520), (20, 404)], 8)).arr(4), FAT * 1.0)
    for k in (1, 2): E = put(E, Cv(W, H).line(curve([(30, 414 + 22 * k), (200, 420 + 22 * k), (330, 406 + 22 * k), (430, 392 + 22 * k), (520, 426 + 22 * k), (600, 444 + 22 * k)], 10), 5).arr(3), FAT * (1.5 - 0.3 * k))
    # 右心室游離壁與右心室腔
    E = put(E, Cv(W, H).poly(curve([(130, 82), (320, 76), (510, 84), (500, 180), (330, 182), (150, 210), (130, 82)], 8)).arr(3), MYO * 0.75)
    E = put(E, Cv(W, H).poly(curve([(176, 110), (320, 96), (468, 106), (452, 150), (334, 152), (204, 172), (176, 110)], 10)).arr(3.2), BLOOD)
    E = put(E, Cv(W, H).line(curve([(176, 108), (320, 94), (468, 104)], 8), 2).arr(1.3), ENDO)
    # 左心室:心室中隔、後壁、心腔
    E = put(E, Cv(W, H).line(curve([(40, 232), (200, 202), (330, 182), (402, 174)], 12), 36).arr(2.6), MYO)
    E = put(E, Cv(W, H).line(curve([(30, 372), (200, 378), (330, 362), (416, 342)], 12), 36).arr(2.6), MYO)
    lv = Cv(W, H).poly(curve([(30, 268), (200, 224), (330, 203), (402, 198), (410, 262), (406, 322), (330, 342), (200, 356), (30, 350), (30, 268)], 10)).arr(3.2)
    E = put(E, lv, BLOOD)
    for pts in ([(30, 262), (200, 220), (330, 199), (402, 194)], [(30, 354), (200, 360), (330, 346), (408, 326)]): E = put(E, Cv(W, H).line(curve(pts, 12), 2).arr(1.4), ENDO)
    E = put(E, Cv(W, H).poly(curve([(150, 356), (190, 330), (240, 326), (272, 348), (150, 356)], 8)).arr(2.6), MYO * 0.95)   # 乳頭肌
    E = put(E, Cv(W, H).line(curve([(268, 332), (310, 318), (352, 308)], 6), 1).arr(1.0), 0.16)                              # 腱索
    # 心包膜積液與心包膜
    E = put(E, Cv(W, H).poly(curve([(30, 392), (200, 398), (330, 382), (420, 362), (450, 372), (432, 392), (330, 408), (200, 422), (30, 416), (30, 392)], 10)).arr(1.6), AN)
    E = put(E, Cv(W, H).line(curve([(20, 424), (200, 430), (330, 416), (436, 398), (520, 428), (610, 446)], 12), 9).arr(2.0), BR)
    # 擴大的主動脈根部:前壁延續自心室中隔,後壁延續為二尖瓣前葉
    E = put(E, Cv(W, H).poly(curve([(400, 160), (440, 122), (520, 108), (640, 124), (640, 304), (520, 308), (440, 304), (404, 280), (400, 160)], 10)).arr(2.6), MYO * 0.5)
    E = put(E, Cv(W, H).poly(curve([(404, 200), (432, 160), (474, 136), (540, 128), (640, 142), (640, 284), (540, 292), (474, 290), (432, 280), (408, 262), (404, 200)], 10)).arr(2.8), BLOOD)
    E = put(E, Cv(W, H).line(curve([(400, 176), (430, 154), (472, 130), (540, 122), (640, 136)], 10), 6).arr(2.0), BR * 0.5)
    E = put(E, Cv(W, H).line(curve([(408, 266), (432, 286), (474, 296), (540, 298), (640, 290)], 10), 6).arr(2.0), BR * 0.5)
    for pts in ([(406, 204), (422, 216), (434, 232)], [(410, 260), (424, 248), (434, 232)]): E = put(E, Cv(W, H).line(curve(pts, 6), 3).arr(1.3), BR * 0.42)   # 主動脈瓣(關閉)
    # 左心房與二尖瓣(開啟)
    E = put(E, Cv(W, H).poly(curve([(412, 300), (470, 304), (560, 304), (616, 332), (604, 404), (520, 420), (444, 394), (416, 350), (412, 300)], 10)).arr(3), BLOOD)
    E = put(E, Cv(W, H).line(curve([(444, 398), (520, 424), (604, 408)], 8), 4).arr(1.8), BR * 0.4)
    E = put(E, Cv(W, H).line(curve([(408, 270), (386, 290), (352, 308)], 8), 5).arr(1.5), BR * 0.45)
    E = put(E, Cv(W, H).line(curve([(416, 344), (392, 334), (368, 320)], 8), 4).arr(1.5), BR * 0.38)
    # 降主動脈(左心房後方)
    E = put(E, Cv(W, H).ell(486, 458, 27, 25).arr(1.8), BR * 0.35); E = put(E, Cv(W, H).ell(486, 458, 22, 20).arr(1.8), AN)
    # 探頭越深橫向解析度越差
    Eb = np.asarray(Image.fromarray(E).resize((W // 4, H // 4), Image.BILINEAR).resize((W, H), Image.BICUBIC)); yy = np.tile(np.linspace(0, 1, H, dtype=np.float32)[:, None], (1, W)); E = E * (1 - yy * 0.7) + Eb * (yy * 0.7)
    sector(E, name, 'P4-2  CARD  PLAX  16cm', apex=(320, 6), half=0.74, r0=14, r1=505, rs=rs, tgc=0.0005)

def us_appy(name, seed=21):
    """線性探頭右下腹:靶心狀、不可壓縮的闌尾橫切面"""
    W, H = 640, 480; rs = np.random.RandomState(seed)
    E = comp(W, H, FAT * 0.55)
    E = put(E, Cv(W, H).poly([(0, 0), (W, 0), (W, 16), (0, 16)]).arr(1.5), BR * 0.8)                # 皮膚
    E = put(E, Cv(W, H).poly([(0, 20), (W, 20), (W, 92), (0, 100)]).arr(2), FAT * 0.22)             # 皮下脂肪
    for _ in range(7):
        y = rs.uniform(30, 90); x = rs.uniform(0, 520); E = put(E, Cv(W, H).line([(x, y), (x + rs.uniform(80, 180), y + rs.uniform(-10, 10))], 2).arr(1), 0.5)
    for y0, th in ((104, 44), (156, 40), (204, 34)):                                               # 三層腹壁肌肉
        E = put(E, Cv(W, H).poly([(0, y0 + 6), (W, y0), (W, y0 + th), (0, y0 + th + 6)]).arr(1.5), MUS * 0.8)
        for k in range(5): E = put(E, Cv(W, H).line([(0, y0 + 10 + k * th / 5), (W, y0 + 6 + k * th / 5)], 1).arr(0.8), MUS * 2.2)
        E = put(E, Cv(W, H).line([(0, y0 + 4), (W, y0 - 2)], 3).arr(1), BR * 0.75)
    E = put(E, Cv(W, H).line([(0, 250), (W, 242)], 3).arr(1), BR)                                   # 腹膜
    E = put(E, Cv(W, H).ell(300, 344, 150, 86).arr(16), FAT * 1.9)                                  # 發炎的高回音脂肪
    for r, v in ((50, MUS * 0.5), (42, FAT * 2.2), (30, MUS * 0.45), (23, FAT * 1.2), (17, AN * 4)): # 靶心:肌層/黏膜下層/黏膜/管腔
        E = put(E, Cv(W, H).ell(300, 344, r * 1.05, r * 0.95).arr(1.6), v)
    E = put(E, Cv(W, H).ell(500, 392, 44, 34).arr(2), BLOOD)                                       # 髂血管
    E = put(E, Cv(W, H).poly(curve([(0, 420), (200, 446), (420, 452), (640, 430), (640, 480), (0, 480), (0, 420)], 8)).arr(3), MUS * 0.7)   # 腰大肌
    E = put(E, Cv(W, H).ell(120, 330, 60, 34).arr(3), FAT * 1.1); E = put(E, Cv(W, H).ell(120, 336, 44, 14).arr(2.5), 0.02)  # 鄰近腸道與氣體陰影
    yy = np.tile(np.arange(H, dtype=np.float32)[:, None], (1, W))
    I = E * speckle(H, W, rs, lat=4.2, ax=1.9) * np.exp(-0.0011 * yy)
    finish(compress(I, 44), name, 'L12-5  ABD  4cm', W, H)

# ───────────────────────── CT ─────────────────────────
# 以 HU 值作畫,再套用窗寬窗位、重建雜訊與輕微模糊。座標沿用 400x300 的版面,輸出放大 2 倍。
SC = 2
def S(pts): return [(x * SC, y * SC) for x, y in pts]
class CT:
    def __init__(s, w, h, seed=1): s.W, s.H = w * SC, h * SC; s.hu = np.full((s.H, s.W), -1000.0, np.float32); s.rs = np.random.RandomState(seed)
    def poly(s, pts, hu, blur=1.6, sm=10): s.hu = put(s.hu, Cv(s.W, s.H).poly(curve(S(list(pts) + [pts[0]]), sm)).arr(blur), hu); return s
    def ell(s, cx, cy, rx, ry, hu, blur=1.6): s.hu = put(s.hu, Cv(s.W, s.H).ell(cx * SC, cy * SC, rx * SC, ry * SC).arr(blur), hu); return s
    def line(s, pts, w, hu, blur=1.2): s.hu = put(s.hu, Cv(s.W, s.H).line(S(pts), max(1, int(w * SC))).arr(blur), hu); return s
    def haze(s, cx, cy, rx, ry, dhu, blur=14): s.hu = s.hu + Cv(s.W, s.H).ell(cx * SC, cy * SC, rx * SC, ry * SC).arr(blur) * dhu; return s
    def save(s, name, label, wl=40, ww=400, noise=13):
        tex = np.asarray(Image.fromarray(s.rs.normal(0, 1, (s.H // 6, s.W // 6)).astype(np.float32)).resize((s.W, s.H), Image.BICUBIC))
        hu = s.hu + np.where(s.hu > -500, tex * noise * 0.5, 0) + s.rs.normal(0, noise, s.hu.shape)
        img = np.clip((hu - (wl - ww / 2)) / ww, 0, 1)
        im = Image.fromarray((img * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.05))
        d = ImageDraw.Draw(im); d.text((14, s.H // 2 - 12), 'R', fill=235, font=font(24)); d.text((s.W - 250, s.H - 28), label + '   SIM', fill=200, font=font(15))
        d.text((14, 12), 'W %d  L %d' % (ww, wl), fill=180, font=font(14))
        im.save(os.path.join(OUT, name + '.jpg'), quality=88)
def ct_abd(name, low=False, appy=False, mesen=False, sma=False, free=False, cta=False, seed=3):
    c = CT(400, 300, seed); rs = c.rs; AO = 380 if cta else 210; VEIN = 70 if cta else 160; LIVER = 75 if cta else 112
    c.poly([(30, 268), (120, 286), (280, 286), (370, 268), (372, 280), (280, 296), (120, 296), (28, 280)], 120, 1.5)                      # 檢查台
    c.ell(200, 150, 177, 125, 30, 1.2); c.ell(200, 150, 175, 123, -105, 1.2)                                                               # 皮膚與皮下脂肪
    c.poly([(48, 150), (62, 96), (120, 58), (200, 48), (280, 58), (338, 96), (352, 150), (336, 206), (278, 244), (200, 250), (122, 244), (64, 206)], 58, 1.5)   # 腹壁肌肉
    c.poly([(58, 150), (71, 101), (124, 67), (200, 58), (276, 67), (329, 101), (342, 150), (327, 200), (274, 232), (200, 224), (126, 232), (73, 200)], -98, 1.5) # 腹腔內脂肪
    c.line([(200, 50), (200, 58)], 2, -90)
    c.ell(158, 240, 32, 18, 55); c.ell(242, 240, 32, 18, 55)                                                                               # 豎脊肌
    c.ell(200, 208, 24, 22, 950, 1.2); c.ell(200, 208, 20, 18, 330, 1.5)                                                                   # 椎體
    c.poly([(178, 222), (188, 236), (192, 252), (200, 262), (208, 252), (212, 236), (222, 222), (212, 226), (200, 246), (188, 226)], 800, 1.2, 4); c.ell(200, 232, 7, 6.5, 25, 1)
    c.ell(166, 206, 17 if low else 12, 20 if low else 15, 58); c.ell(234, 206, 17 if low else 12, 20 if low else 15, 58)                   # 腰大肌
    def loop(x, y, r, wall, lum, t=2.4):
        c.ell(x, y, r, r * rs.uniform(0.8, 1.0), wall, 1.3); c.ell(x, y, max(1, r - t), max(1, r * 0.9 - t), lum, 1.3)
    if low:
        c.poly([(60, 196), (66, 140), (92, 110), (114, 112), (118, 150), (104, 214), (84, 232)], 1000, 1.2); c.poly([(72, 196), (78, 146), (96, 124), (106, 150), (96, 208), (84, 220)], 380, 2)
        c.poly([(340, 196), (334, 140), (308, 110), (286, 112), (282, 150), (296, 214), (316, 232)], 1000, 1.2); c.poly([(328, 196), (322, 146), (304, 124), (294, 150), (304, 208), (316, 220)], 380, 2)
        for x, col in ((186, AO), (214, AO), (178, VEIN), (222, VEIN)): c.ell(x, 182 if col == AO else 192, 6, 6 if col == AO else 5, col, 1.1)
        c.poly([(150, 74), (200, 66), (250, 74), (246, 84), (200, 78), (154, 84)], 58, 1.3)                                                # 腹直肌
        for i in range(12): loop(rs.uniform(168, 300), rs.uniform(92, 166), rs.uniform(10, 16), 105, -1000 if rs.rand() < 0.35 else 28)
        c.ell(126, 126, 26, 20, 100, 1.4); c.ell(126, 126, 23, 17, 35, 1.6)                                                                # 盲腸與糞便
        for _ in range(14): c.ell(126 + rs.uniform(-16, 16), 126 + rs.uniform(-11, 11), rs.uniform(1.5, 4), rs.uniform(1.5, 3.5), -700 if rs.rand() < 0.5 else 70, 1.2)
        if appy:
            c.haze(140, 174, 34, 24, 62); [c.line([(140 + 14 * math.cos(a), 174 + 14 * math.sin(a)), (140 + 30 * math.cos(a), 174 + 26 * math.sin(a))], 0.7, -30, 1.4) for a in np.linspace(0, 6.2, 9)]
            c.ell(140, 174, 11.5, 10.5, 150, 1.3); c.ell(140, 174, 6, 5.5, 22, 1.4)                                                       # 擴張、管壁增厚的闌尾
        else: c.ell(142, 168, 3.6, 3.2, 100, 1.1); c.ell(142, 168, 1.4, 1.2, -400, 1)
    else:
        c.poly([(60, 150), (66, 100), (108, 72), (160, 66), (196, 84), (198, 122), (176, 164), (128, 196), (82, 198)], LIVER, 1.8)        # 肝臟
        for _ in range(7): x, y = rs.uniform(84, 170), rs.uniform(92, 170); c.line([(x, y), (x + rs.uniform(-16, 16), y + rs.uniform(-12, 12))], rs.uniform(1.5, 3.5), LIVER + (70 if not cta else 20), 1.5)
        c.ell(152, 154, 12, 8, 12, 1.5)                                                                                                    # 膽囊
        c.poly([(228, 84), (262, 70), (300, 82), (312, 106), (290, 128), (248, 126), (226, 106)], 90, 1.5); c.poly([(232, 88), (262, 76), (296, 86), (306, 106), (288, 122), (250, 120), (232, 104)], 32, 1.6)   # 胃
        c.poly([(238, 84), (262, 76), (292, 86), (292, 92), (238, 92)], -1000, 1.1, 3)                                                    # 胃內氣體(氣液面)
        c.poly([(318, 118), (338, 150), (334, 192), (316, 206), (302, 180), (302, 140)], 78 if cta else 122, 1.8)                         # 脾臟
        for kx, sg in ((124, 1), (280, -1)):
            c.ell(kx, 212, 21, 27, 230 if cta else 185, 1.5); c.ell(kx + sg * 7, 211, 9, 12, -70, 1.6); c.ell(kx + sg * 10, 211, 4, 5, 20, 1.3)   # 腎臟
        c.poly([(168, 142), (206, 132), (246, 142), (264, 152), (258, 160), (214, 154), (176, 156)], 70 if cta else 100, 1.8)             # 胰臟
        c.ell(184, 180, 11, 8, VEIN, 1.3); c.ell(214, 180, 10.5, 10.5, AO, 1.2)                                                           # 下腔靜脈、主動脈
        thick = mesen or sma
        if thick:
            if mesen: c.haze(246, 126, 62, 44, 48)
            for i in range(10): loop(rs.uniform(200, 300), rs.uniform(92, 168) if i else 120, rs.uniform(11, 16), 62 if mesen else 55, 24, 5.2 if mesen else 2.6)
            c.ell(210, 158, 6.5, 6.5, AO if sma else 200, 1.0); c.ell(210, 158, 5.0, 5.0, 48, 1.1)                                        # 上腸繫膜動脈:充填缺損
        else:
            for i in range(8): loop(rs.uniform(204, 296), rs.uniform(138, 172), rs.uniform(9, 13), 105, -1000 if rs.rand() < 0.3 else 30)
            c.ell(210, 158, 5, 5, AO, 1.0)
        c.ell(198, 156, 6, 5, VEIN, 1.1)                                                                                                   # 上腸繫膜靜脈
        if free:
            c.poly([(98, 84), (140, 66), (200, 58), (262, 66), (302, 84), (262, 76), (200, 70), (140, 77)], -1000, 1.1, 8)                # 腹壁下方的游離氣體
            for x, y, r in ((160, 124, 4), (172, 132, 2.6), (150, 134, 2.2), (182, 122, 1.8)): c.ell(x, y, r, r, -1000, 1.0)
            c.poly([(58, 152), (62, 178), (84, 200), (112, 206), (88, 196), (70, 176), (66, 150)], 12, 1.5)                               # 肝周積液
    c.save(name, ('CTA  ' if cta else 'CT +C  ') + '5.0 mm')
def ct_head(name, seed=9):
    c = CT(360, 400, seed); rs = c.rs
    c.ell(180, 200, 150, 180, 20, 1.2); c.ell(180, 200, 147, 177, -80, 1.2); c.ell(180, 200, 142, 172, 1100, 1.1); c.ell(180, 200, 137, 167, 450, 1.3); c.ell(180, 200, 133, 163, 1100, 1.1)
    c.ell(180, 200, 129, 159, 8, 1.2); c.ell(180, 200, 127, 157, 38, 1.6)                                                                  # 蜘蛛膜下腔與皮質
    c.hu = c.hu + Cv(c.W, c.H).ell(124 * SC, 196 * SC, 40 * SC, 86 * SC).ell(236 * SC, 196 * SC, 40 * SC, 86 * SC).arr(18) * -9          # 白質
    for i in range(30):
        a = (i / 30) * 2 * math.pi + rs.uniform(-0.05, 0.05); r1, r0 = 0.99, rs.uniform(0.80, 0.9)
        c.line([(180 + 127 * r1 * math.cos(a), 200 + 157 * r1 * math.sin(a)), (180 + 127 * r0 * math.cos(a + rs.uniform(-0.06, 0.06)), 200 + 157 * r0 * math.sin(a))], 1.4, 12, 1.5)
    c.poly([(171, 132), (154, 122), (142, 142), (150, 162), (166, 190), (176, 196), (176, 160)], 6, 1.6, 6); c.poly([(189, 132), (206, 122), (218, 142), (210, 162), (194, 190), (184, 196), (184, 160)], 6, 1.6, 6)   # 側腦室前角
    c.poly([(170, 224), (150, 236), (140, 266), (148, 274), (164, 256), (174, 238)], 6, 1.6, 6); c.poly([(190, 224), (210, 236), (220, 266), (212, 274), (196, 256), (186, 238)], 6, 1.6, 6)
    c.ell(180, 210, 2.6, 12, 6, 1.2); c.line([(180, 42), (180, 122)], 1.2, 52); c.line([(180, 284), (180, 358)], 1.2, 52)
    for x, y in ((180, 234), (152, 262), (208, 262)): c.ell(x, y, 2.4, 2.4, 260, 1.0)                                                      # 松果體與脈絡叢鈣化
    c.save(name, 'CT -C  5.0 mm', wl=40, ww=80, noise=3.2)
def ct_chest(name, flap=False, seed=21):
    c = CT(400, 300, seed); rs = c.rs
    c.poly([(30, 268), (120, 286), (280, 286), (370, 268), (372, 280), (280, 296), (120, 296), (28, 280)], 120, 1.5)
    c.ell(200, 150, 180, 127, 30, 1.2); c.ell(200, 150, 178, 125, -105, 1.2); c.ell(200, 152, 164, 110, 55, 1.6)
    c.poly([(186, 56), (120, 58), (62, 106), (46, 150), (58, 204), (112, 238), (166, 232), (174, 172), (164, 110)], -860, 1.6); c.poly([(214, 56), (280, 58), (338, 106), (354, 150), (342, 204), (288, 238), (252, 232), (254, 196), (280, 150), (258, 96)], -860, 1.6)
    for i in range(60):
        L = i % 2; x = rs.uniform(262, 340) if L else rs.uniform(58, 150); y = rs.uniform(80, 220); r = rs.uniform(0.6, 2.4) * (1.6 if abs(x - 200) < 90 else 1); c.ell(x, y, r, r, 60, 1.1)
    for a in np.linspace(-2.9, -0.2, 9):                                                                                                    # 肋骨
        x, y = 200 + 168 * math.cos(a), 152 + 114 * math.sin(a); c.ell(x, y, 9, 5.5, 900, 1.2); c.ell(x, y, 6.5, 3, 300, 1.2)
    for a in np.linspace(0.35, 2.8, 8):
        x, y = 200 + 168 * math.cos(a), 152 + 114 * math.sin(a); c.ell(x, y, 9, 5.5, 900, 1.2); c.ell(x, y, 6.5, 3, 300, 1.2)
    c.poly([(176, 40), (224, 40), (226, 52), (174, 52)], 800, 1.3, 3); c.poly([(180, 43), (220, 43), (220, 49), (180, 49)], 320, 1.3, 3)   # 胸骨
    c.ell(200, 232, 23, 21, 950, 1.2); c.ell(200, 232, 19, 17, 330, 1.5); c.poly([(180, 246), (190, 258), (200, 276), (210, 258), (220, 246), (210, 250), (200, 264), (190, 250)], 800, 1.2, 4); c.ell(200, 255, 6.5, 6, 25, 1)
    c.poly([(150, 70), (200, 62), (250, 72), (268, 110), (262, 160), (236, 210), (176, 210), (150, 160), (140, 110)], 40, 2.2)             # 縱膈
    c.poly([(176, 96), (210, 86), (244, 98), (268, 110), (302, 112), (302, 128), (266, 130), (242, 126), (224, 146), (196, 142), (150, 148), (108, 136), (108, 122), (150, 126)], 330, 1.5)   # 肺動脈幹與左右分支
    c.ell(142, 116, 11, 13, 300, 1.2)                                                                                                       # 上腔靜脈
    c.ell(190, 166, 8, 6, -1000, 1.1); c.ell(222, 166, 8, 6, -1000, 1.1); c.ell(214, 196, 6, 4, 35, 1.2)                                   # 主支氣管、食道
    def aorta(cx, cy, r, rot):
        c.ell(cx, cy, r + 1.6, r + 1.6, 70, 1.1); c.ell(cx, cy, r, r, 360, 1.1)
        if flap:
            ca, sa = math.cos(rot), math.sin(rot); T = lambda x, y: (cx + x * ca - y * sa, cy + x * sa + y * ca)
            arc = [T(r * math.cos(t), -r * math.sin(t)) for t in np.linspace(0.05, math.pi - 0.05, 14)]; fl = [T(x, r * 0.42 * (1 - (x / r) ** 2)) for x in np.linspace(-r * 0.98, r * 0.98, 14)]
            c.poly(arc + fl, 235, 1.2, 3); c.line(fl, 1.1, 75, 1.0)                                                                        # 假腔與內膜瓣
    aorta(176, 108, 27 if flap else 20, 0.6); aorta(246, 198, 17 if flap else 14, -0.9)
    c.save(name, 'CTA chest  2.5 mm', wl=60, ww=450, noise=11)

if __name__ == '__main__':
    ct_abd('c_nl'); ct_abd('c_appy', low=True, appy=True, seed=4); ct_abd('c_mesen', mesen=True, seed=8); ct_abd('c_free', free=True, seed=3)
    ct_abd('a_sma', sma=True, cta=True, seed=8); ct_abd('a_nl', cta=True, seed=3); ct_head('h_nl'); ct_chest('t_dis', flap=True); ct_chest('t_nl')
    cxr('x_nl'); cxr('x_wide', wide=True, seed=2); cxr('x_free', free=True, seed=3)
    us_kidney('u_hydro', hydro=True, side='L'); us_kidney('u_ff', fluid=True, side='R', seed=6)
    us_heart('u_aorta'); us_appy('u_appy'); kub('k_nl')
    print(sorted(os.listdir(OUT)))
