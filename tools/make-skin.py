"""合成皮膚照片風格的模擬影像(帶狀疱疹、經皮貼片),輸出到 assets/vis/。
   膚色底 + 打光漸層 + 皮膚紋理與色斑 + 解剖陰影,再疊上紅斑、水疱(含反光)或貼片。
   全部是程式合成,不是真實病人照片。用法: python tools/make-skin.py  (需 Pillow、numpy)"""
import os, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'vis'); os.makedirs(OUT, exist_ok=True)

def noise(rs, H, W, cell):
    a = rs.normal(0, 1, (max(2, H // cell), max(2, W // cell))).astype(np.float32)
    return np.asarray(Image.fromarray(a).resize((W, H), Image.BICUBIC))
def mask(W, H, draw_fn, blur):
    im = Image.new('L', (W, H), 0); draw_fn(ImageDraw.Draw(im))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(blur)), dtype=np.float32) / 255
def font(sz):
    for f in ('arialbd.ttf', 'arial.ttf', 'DejaVuSans-Bold.ttf'):
        try: return ImageFont.truetype(f, sz)
        except Exception: pass
    return ImageFont.load_default()
def skin(W, H, rs, tone=(216, 172, 142)):
    xx = np.tile(np.arange(W, dtype=np.float32), (H, 1)) / W; yy = np.tile(np.arange(H, dtype=np.float32)[:, None], (1, W)) / H
    light = 1.10 - 0.24 * (0.45 * xx + 0.55 * yy)
    col = np.ones((H, W, 3), np.float32) * np.array(tone, np.float32) * light[..., None]
    col *= (1 + 0.014 * noise(rs, H, W, 90) + 0.014 * noise(rs, H, W, 12))[..., None]
    col[..., 0] *= 1 + 0.025 * noise(rs, H, W, 26)                       # 淡淡的紅色斑駁
    col[..., 2] *= 1 - 0.02 * noise(rs, H, W, 30)
    fine = rs.normal(0, 1, (H, W)).astype(np.float32)                   # 毛孔與細紋
    fine = np.asarray(Image.fromarray(fine).resize((W // 2, H // 2), Image.BILINEAR).resize((W, H), Image.BICUBIC)) * 1.6
    lines = np.asarray(Image.fromarray(rs.normal(0, 1, (H // 2, W // 10)).astype(np.float32)).resize((W, H), Image.BICUBIC))
    col *= (1 + 0.045 * fine + 0.012 * lines)[..., None]
    for _ in range(int(W * H / 60000)):                                  # 痣與小色斑
        x, y, r = rs.uniform(0, W), rs.uniform(0, H), rs.uniform(1.2, 3.2)
        m = mask(W, H, lambda d: d.ellipse((x - r, y - r, x + r, y + r), fill=255), 0.8)
        col = col * (1 - 0.55 * m[..., None]) + np.array((120, 82, 60), np.float32) * 0.55 * m[..., None]
    return col
def shade(col, m, k, warm=True):
    f = 1 - k * m; col = col * f[..., None]
    if warm and k > 0: col[..., 0] *= 1 + 0.04 * m
    return col
def blend(col, m, rgb, a):
    w = (a * m)[..., None]; return col * (1 - w) + np.array(rgb, np.float32) * w
def finish(col, name, rs, caption, W, H):
    xx = np.tile(np.arange(W, dtype=np.float32), (H, 1)) / W - 0.5; yy = np.tile(np.arange(H, dtype=np.float32)[:, None], (1, W)) / H - 0.5
    col = col * (1 - 0.35 * (xx * xx + yy * yy))[..., None] + rs.normal(0, 2.2, col.shape)
    im = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8), 'RGB').filter(ImageFilter.GaussianBlur(0.55))
    d = ImageDraw.Draw(im); d.text((15, H - 29), caption, fill=(40, 30, 26), font=font(16)); d.text((14, H - 30), caption, fill=(250, 246, 240), font=font(16))
    im.save(os.path.join(OUT, name + '.jpg'), quality=90)

def zoster(name='s_zoster', seed=42):
    """背面照:脊椎溝在畫面左側,皮疹自脊椎旁沿皮節向病人右側(畫面右方)斜下延伸,不過中線"""
    W, H = 800, 600; rs = np.random.RandomState(seed); col = skin(W, H, rs)
    spine = [(196, 0), (202, 150), (204, 300), (198, 450), (190, 600)]
    col = shade(col, mask(W, H, lambda d: d.line(spine, fill=255, width=20), 16), 0.42)
    col = shade(col, mask(W, H, lambda d: (d.line([(x - 70, y) for x, y in spine], fill=255, width=50), d.line([(x + 72, y) for x, y in spine], fill=255, width=60)), 30), -0.10, False)
    col = shade(col, mask(W, H, lambda d: d.arc((330, -260, 900, 200), 20, 150, fill=255, width=22), 22), 0.22)       # 肩胛骨下緣
    for i in range(5): col = shade(col, mask(W, H, lambda d, i=i: d.line([(250, 180 + i * 92), (800, 300 + i * 96)], fill=255, width=14), 22), 0.07)   # 肋間
    # 皮疹帶:9 個群聚
    cl = []
    for i in range(9):
        t = i / 8.0; cl.append((238 + t * 548 + rs.uniform(-14, 14), 262 + t * 122 + 16 * math.sin(t * 6) + rs.uniform(-12, 12), rs.uniform(0.8, 1.2)))
    def ery(d):
        for x, y, k in cl:
            for _ in range(6):
                ox, oy, rx, ry = rs.uniform(-30, 30) * k, rs.uniform(-20, 20) * k, rs.uniform(22, 44) * k, rs.uniform(16, 32) * k
                d.ellipse((x + ox - rx, y + oy - ry, x + ox + rx, y + oy + ry), fill=255)
    e = mask(W, H, ery, 9); e2 = mask(W, H, lambda d: [d.ellipse((x - 26 * k, y - 18 * k, x + 26 * k, y + 18 * k), fill=255) for x, y, k in cl], 12)
    col = blend(col, e * (0.8 + 0.2 * noise(rs, H, W, 10)), (206, 92, 86), 0.55); col = blend(col, e2, (176, 58, 62), 0.30)
    col = shade(col, np.clip(mask(W, H, ery, 18) - e, 0, 1), -0.03, False)                                          # 周圍輕微腫脹的亮邊
    # 水疱:透明圓頂、邊緣紅暈、反光;靠脊椎的較早期群聚部分已結痂
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); hi = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dh = ImageDraw.Draw(hi)
    for ci, (x, y, k) in enumerate(cl):
        for _ in range(int(rs.uniform(11, 19))):
            vx, vy, r = x + rs.normal(0, 22) * k, y + rs.normal(0, 14) * k, rs.uniform(3.2, 8.5) * k
            crust = ci < 2 and rs.rand() < 0.5
            d.ellipse((vx - r - 1.6, vy - r - 1.6, vx + r + 1.6, vy + r + 1.6), fill=(150, 40, 46, 150))
            if crust:
                d.ellipse((vx - r, vy - r * 0.85, vx + r, vy + r * 0.85), fill=(128, 78, 48, 235)); d.ellipse((vx - r * 0.5, vy - r * 0.4, vx + r * 0.3, vy + r * 0.2), fill=(160, 104, 62, 200)); continue
            d.ellipse((vx - r, vy - r, vx + r, vy + r), fill=(238, 222, 188, 232))
            d.ellipse((vx - r * 0.55, vy - r * 0.5, vx + r * 0.95, vy + r * 0.95), fill=(214, 184, 150, 120))                 # 背光側陰影
            d.ellipse((vx - r * 0.75, vy - r * 0.75, vx + r * 0.35, vy + r * 0.35), fill=(246, 236, 210, 150))
            if r > 6 and rs.rand() < 0.3: d.ellipse((vx - r * 0.25, vy - r * 0.2, vx + r * 0.25, vy + r * 0.25), fill=(196, 160, 128, 170))   # 中央凹陷
            hr = max(1.0, r * 0.24); dh.ellipse((vx - r * 0.45 - hr, vy - r * 0.48 - hr, vx - r * 0.45 + hr, vy - r * 0.48 + hr), fill=(255, 255, 255, 235))
    base = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8), 'RGB').convert('RGBA')
    base = Image.alpha_composite(base, lay.filter(ImageFilter.GaussianBlur(0.9))); base = Image.alpha_composite(base, hi.filter(ImageFilter.GaussianBlur(0.6)))
    finish(np.asarray(base.convert('RGB'), dtype=np.float32), name, rs, 'BACK   patient right  >        SIM', W, H)

def patch(name='s_patch', seed=17):
    """左:前胸上部兩片;右:上背一片。半透明貼片有邊框、藥物層、印字與反光"""
    W, H = 800, 520; rs = np.random.RandomState(seed); col = skin(W, H, rs, tone=(208, 164, 134))
    # 前胸:鎖骨、胸骨上切跡、胸骨中線、胸肌下緣
    col = shade(col, mask(W, H, lambda d: (d.line([(200, 74), (40, 30)], fill=255, width=12), d.line([(200, 74), (360, 30)], fill=255, width=16)), 13), 0.26)
    col = shade(col, mask(W, H, lambda d: (d.line([(200, 54), (40, 10)], fill=255, width=14), d.line([(200, 54), (360, 10)], fill=255, width=16)), 12), -0.12, False)
    col = shade(col, mask(W, H, lambda d: d.ellipse((178, 36, 222, 80), fill=255), 10), 0.36)
    col = shade(col, mask(W, H, lambda d: d.line([(200, 90), (200, 520)], fill=255, width=14), 18), 0.20)
    col = shade(col, mask(W, H, lambda d: (d.arc((10, 250, 200, 470), 20, 160, fill=255, width=14), d.arc((200, 250, 390, 470), 20, 160, fill=255, width=18)), 20), 0.17)
    # 上背:脊椎溝、肩胛骨
    col = shade(col, mask(W, H, lambda d: d.line([(540, 0), (544, 260), (538, 520)], fill=255, width=20), 16), 0.42)
    col = shade(col, mask(W, H, lambda d: (d.arc((560, 60, 820, 420), 110, 250, fill=255, width=14), d.arc((270, 60, 520, 420), 290, 70, fill=255, width=20)), 22), 0.20)
    base = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8), 'RGB').convert('RGBA')
    def sticker(cx, cy, ang):
        w, h = 108, 82; L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L); x0, y0 = cx - w / 2, cy - h / 2
        sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((x0 + 3, y0 + 5, x0 + w + 3, y0 + h + 5), 14, fill=(60, 30, 20, 90))
        d.rounded_rectangle((x0, y0, x0 + w, y0 + h), 14, fill=(250, 246, 232, 120), outline=(214, 204, 180, 230), width=2)
        d.rounded_rectangle((x0 + 16, y0 + 14, x0 + w - 16, y0 + h - 14), 8, fill=(240, 232, 208, 120), outline=(206, 194, 166, 150), width=1)
        for i, ln in enumerate((52, 40, 30)): d.line([(x0 + 26, y0 + 28 + i * 13), (x0 + 26 + ln, y0 + 28 + i * 13)], fill=(96, 118, 158, 190), width=3)
        d.polygon([(x0 + 12, y0 + h - 6), (x0 + 44, y0 + 4), (x0 + 60, y0 + 4), (x0 + 28, y0 + h - 6)], fill=(255, 255, 255, 165))        # 反光
        d.line([(x0 + w - 22, y0 + 6), (x0 + w - 8, y0 + 22)], fill=(214, 204, 180, 160), width=1)                                       # 邊角皺摺
        rot = lambda im: im.rotate(ang, resample=Image.BICUBIC, center=(cx, cy))
        return rot(sh).filter(ImageFilter.GaussianBlur(4)), rot(L).filter(ImageFilter.GaussianBlur(0.7))
    for cx, cy, ang in ((150, 208, 9), (296, 300, -7), (656, 232, -11)):
        a, b = sticker(cx, cy, ang); base = Image.alpha_composite(Image.alpha_composite(base, a), b)
    d = ImageDraw.Draw(base); d.rectangle((396, 0, 404, H), fill=(18, 18, 18, 255))
    for x, t in ((14, 'FRONT'), (418, 'BACK')): d.text((x + 1, 13), t, fill=(40, 30, 26, 255), font=font(16)); d.text((x, 12), t, fill=(250, 246, 240, 255), font=font(16))
    finish(np.asarray(base.convert('RGB'), dtype=np.float32), name, rs, 'SIM', W, H)

if __name__ == '__main__':
    zoster(); patch(); print('skin ok')
