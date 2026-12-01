"""由 Gemini 產生的白班場景(assets/ed_src.jpg)製作遊戲用的白班與夜班背景。
需要 Pillow 與 numpy。執行:python tools/make-scenes.py"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
W, H = 1376, 768
src = Image.open(os.path.join(ROOT, 'ed_src.jpg')).convert('RGB').resize((W, H), Image.LANCZOS)
src.save(os.path.join(ROOT, 'bg_day.jpg'), quality=90)

# 1) 建築外的背景遮罩:從邊緣多點做色彩容差填充
MARK = (255, 0, 255)
tmp = src.copy()
seeds = [(x, y) for x in range(2, W, 40) for y in (2, H - 3)] + [(x, y) for y in range(2, H, 40) for x in (2, W - 3)]
for s in seeds:
    if tmp.getpixel(s) != MARK:
        ImageDraw.floodfill(tmp, s, MARK, thresh=30)
outside = (np.array(tmp) == np.array(MARK)).all(axis=2)
outside = np.array(Image.fromarray((outside * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))) / 255.0

a = np.array(src).astype('float32') / 255.0
# 2) 室內:冷色調、略暗,保留工作區亮度
night = a * np.array([0.60, 0.70, 0.95], dtype='float32')
night = np.clip((night - 0.5) * 1.08 + 0.5, 0, 1)

# 3) 天花板燈在床位與護理站投下的光池(screen 混合)
yy, xx = np.mgrid[0:H, 0:W].astype('float32')
light = np.zeros((H, W), dtype='float32')
for cx, cy, r, k in [(510, 285, 150, .34), (696, 330, 150, .34), (882, 376, 150, .34), (1068, 422, 150, .34), (690, 525, 230, .42), (270, 520, 150, .22), (930, 610, 130, .2)]:
    d = ((xx - cx) ** 2 + ((yy - cy) * 1.7) ** 2) / (r * r)
    light = np.maximum(light, k * np.exp(-d * 1.6))
warm = np.array([1.0, 0.97, 0.86], dtype='float32')
night = 1 - (1 - night) * (1 - light[..., None] * warm)

# 4) 窗戶與入口玻璃:壓成夜色(保留窗框線條)
glass = Image.new('L', (W, H), 0); g = ImageDraw.Draw(glass)
for poly in [[(533, 40), (1034, 132), (1034, 222), (533, 130)], [(1066, 145), (1278, 185), (1278, 275), (1066, 237)], [(150, 300), (320, 205), (320, 400), (150, 472)], [(14, 268), (150, 190), (196, 200), (60, 300)]]:
    g.polygon(poly, fill=255)
gm = np.array(glass.filter(ImageFilter.GaussianBlur(1.5))).astype('float32')[..., None] / 255.0
lum = a.mean(axis=2, keepdims=True)
dark = np.clip(lum * np.array([0.10, 0.16, 0.36], dtype='float32') + np.array([0.02, 0.04, 0.10], dtype='float32'), 0, 1)
night = night * (1 - gm) + dark * gm

# 5) 建築外:深藍漸層
grad = np.linspace(0, 1, H, dtype='float32')[:, None, None]
sky = np.array([0.04, 0.07, 0.17], dtype='float32') * (1 - grad) + np.array([0.09, 0.13, 0.27], dtype='float32') * grad
sky = np.broadcast_to(sky, (H, W, 3))
night = night * (1 - outside[..., None]) + sky * outside[..., None]
Image.fromarray((np.clip(night, 0, 1) * 255).astype('uint8')).save(os.path.join(ROOT, 'bg_night.jpg'), quality=90)
print('ok', W, H, 'outside ratio', round(float(outside.mean()), 3))
