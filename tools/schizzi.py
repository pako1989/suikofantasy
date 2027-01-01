# Da una schermata quadrata a uno schizzo a matita su carta, con una croce in mezzo: python3 tools/schizzi.py <cartella con <id>.png>  ->  quadri/z_<id>.webp (servono Pillow e numpy)
import sys, glob, os
import numpy as np
from PIL import Image, ImageFilter, ImageOps
N = 420
for f in sorted(glob.glob(sys.argv[1] + '/*.png')):
    im = Image.open(f).convert('RGB').resize((N, N)); g = ImageOps.autocontrast(ImageOps.grayscale(im).filter(ImageFilter.GaussianBlur(.6)), cutoff=1); b = ImageOps.invert(g).filter(ImageFilter.GaussianBlur(7))
    G, B = np.asarray(g, float), np.asarray(b, float); rng = np.random.default_rng(3)
    s = np.clip(G * 255 / (256 - B), 0, 255) * .72 + np.clip(G * 1.1 + 40, 0, 255) * .28 + rng.normal(0, 5, G.shape); s = (np.clip(s, 0, 255) / 255)[..., None]
    carta, matita, rosso = np.array([236, 222, 188.]), np.array([66, 54, 50.]), np.array([168, 52, 40.]); o = matita + (carta - matita) * s
    y, x = np.mgrid[0:N, 0:N]; c = N / 2; r = np.maximum(abs(x - c), abs(y - c)) / c; v = np.clip((r - .86) / .14, 0, 1)[..., None]; o = o * (1 - v) + carta * v
    X, Y = x - c, y - c - 6; trema = np.sin(y / 3) * .8; d = np.minimum(abs(X - Y * 1.1 + trema), abs(X + Y * .95 - trema)); k = (np.clip(3.4 - d, 0, 1.6) / 1.6 * (np.hypot(X, Y) < 19) * .85)[..., None]; o = o * (1 - k) + rosso * k
    n = os.path.basename(f)[:-4]; Image.fromarray(o.astype('uint8')).save(f'quadri/z_{n}.webp', quality=72, method=6); print(n)
