"""把 Gemini 產生的角色圖(洋紅底)去背、切格,輸出 assets/cast/*.webp 與 data/cast.js。
用法: python tools/make-cast.py   (需 Pillow、numpy);只重做夥伴圖(MUSE 產生,assets/src/buddy_*.jpg):python tools/make-cast.py buddy"""
import os, re, sys, json, numpy as np
from PIL import Image, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'assets', 'src'), os.path.join(ROOT, 'assets', 'cast')
os.makedirs(OUT, exist_ok=True)
EX = ['ok', 'pain', 'worry', 'out', 'dizzy', 'happy']
SHEETS = {
    'cast_staff.jpg': (2, 4, ['doctor', 'nurse', 'emt', 'porter', 'student', 'fam_f', 'fam_m', 'fam_y'], 420),
    'cast_men.jpg': (2, 6, ['m_adult_' + e for e in EX] + ['m_old_' + e for e in EX], 300),
    'cast_women.jpg': (2, 6, ['f_adult_' + e for e in EX] + ['f_old_' + e for e in EX], 300),
}
def key(im):
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = np.minimum(r, b) - g                      # 洋紅程度
    alpha = np.clip(1 - (m - 70) / 70, 0, 1)
    edge = alpha < 1                              # 邊緣去洋紅溢色
    r2 = np.where(edge, np.minimum(r, g + 25), r); b2 = np.where(edge, np.minimum(b, g + 25), b)
    out = np.dstack([r2, g, b2, alpha * 255]).astype(np.uint8)
    im2 = Image.fromarray(out, 'RGBA')
    al = im2.getchannel('A').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    im2.putalpha(al); return im2
def bands(mask, axis, n):
    """沿 axis 投影,取出 n 段最長的不透明區間"""
    on = mask.any(axis=axis); runs = []; s = None
    for i, v in enumerate(on):
        if v and s is None: s = i
        if not v and s is not None: runs.append((s, i)); s = None
    if s is not None: runs.append((s, len(on)))
    runs = [r for r in runs if r[1] - r[0] > 20]
    runs = sorted(sorted(runs, key=lambda r: r[0] - r[1])[:n])
    assert len(runs) == n, (len(runs), n)
    return runs
manifest = {}
ONLY_BUDDY = 'buddy' in sys.argv[1:]
if ONLY_BUDDY: manifest = json.loads(re.search(r'CAST = (\{.*?\});', open(os.path.join(ROOT, 'data', 'cast.js'), encoding='utf-8').read()).group(1))
for k in ['cat', 'penguin', 'owl', 'robot', 'dragon']:
    im = key(Image.open(os.path.join(SRC, 'buddy_' + k + '.jpg'))); A = np.asarray(im)[..., 3] > 40
    ys, xs = np.where(A.any(axis=1))[0], np.where(A.any(axis=0))[0]; im = im.crop((xs[0], ys[0], xs[-1] + 1, ys[-1] + 1))
    w = round(im.width * 200 / im.height); im.resize((w, 200), Image.LANCZOS).save(os.path.join(OUT, 'buddy_' + k + '.webp'), 'WEBP', quality=88, method=6); manifest['buddy_' + k] = [w, 200]
for fn, (nr, nc, names, H) in ({} if ONLY_BUDDY else SHEETS).items():
    im = key(Image.open(os.path.join(SRC, fn))); A = np.asarray(im)[..., 3] > 40
    k = 0
    for (y0, y1) in bands(A, 1, nr):
        for (x0, x1) in bands(A[y0:y1], 0, nc):
            sub = A[y0:y1, x0:x1]; ys = np.where(sub.any(axis=1))[0]
            cell = im.crop((x0, y0 + ys[0], x1, y0 + ys[-1] + 1))
            w = round(cell.width * H / cell.height); cell = cell.resize((w, H), Image.LANCZOS)
            cell.save(os.path.join(OUT, names[k] + '.webp'), 'WEBP', quality=90, method=6)
            manifest[names[k]] = [w, H]; k += 1
with open(os.path.join(ROOT, 'data', 'cast.js'), 'w', encoding='utf-8') as f:
    f.write('/* 由 tools/make-cast.py 產生:角色圖的寬高(Gemini 產圖,去背切格) */\n(function () { const G = typeof window !== \'undefined\' ? window : globalThis; (G.OC = G.OC || {}).CAST = ' + json.dumps(manifest) + '; })();\n')
print(len(manifest), 'sprites'); print(manifest)
