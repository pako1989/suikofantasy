"""Dove stanno gli occhi, per il battito delle ciglia: python3 tools/palpebre.py [foglio.png]
Confronta ritratti/<id>.webp con <id>_chiusi.webp e scrive src/data/palpebre.js: la fascia degli occhi, in punti del ritratto (600x700).
Con un nome di file salva anche un foglio di controllo: il volto, lo stesso a occhi chiusi, e le altre espressioni a occhi chiusi."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

R = Path(__file__).resolve().parent.parent

def apri(n):
    return Image.open(R / f'ritratti/{n}.webp').convert('RGBA')


def tratti(v, minimo, buco):
    """Tratti di fila sopra il minimo, uniti se il buco è piccolo: [(inizio, fine, peso)]"""
    T = []
    for i in np.where(v > minimo)[0]:
        if T and i - T[-1][1] <= buco:
            T[-1][1] = int(i)
        else:
            T.append([int(i), int(i)])
    return [(a, b, float(v[a:b + 1].sum())) for a, b in T]


def occhi(n):
    """La fascia degli occhi: da x a x, da y a y"""
    a, b = (np.asarray(apri(k), np.int16) for k in (n, n + '_chiusi'))
    d = np.abs(a - b)[..., :3].max(2)
    d[(a[..., 3] < 250) & (b[..., 3] < 250)] = 0
    m = d > 70
    m[:215] = m[385:] = False
    m[:, :250] = m[:, 470:] = False
    # la riga degli occhi è quella dove cambia di più; le sopracciglia stanno più su
    y = int(np.convolve(m.sum(1), np.ones(25), 'same').argmax())
    k = m[y - 26:y + 27]
    X = [t for t in tratti(np.convolve(k.sum(0), np.ones(5) / 5, 'same'), 1.2, 7) if t[2] > 60]
    x0, x1 = X[0][0], X[-1][1]
    r = max(tratti(k[:, x0:x1 + 1].sum(1), 2, 2), key=lambda t: t[2])
    return [max(x0 - 12, 0), x1 + 12, y - 26 + r[0] - 10, y - 26 + r[1] + 10]


def chiudi(im, chiuso, O):
    """Come lo mostra il gioco: una fascia coi bordi sfumati"""
    yy, xx = np.mgrid[0:im.height, 0:im.width]
    x0, x1, y0, y1 = O
    sf = lambda v, a, b: np.clip(np.minimum(v - a, b - v) / 10, 0, 1)
    return Image.composite(chiuso, im, Image.fromarray((sf(xx, x0, x1) * sf(yy, y0, y1) * 255).astype('uint8')))


if __name__ == '__main__':
    N = sorted(f.name[:-12] for f in (R / 'ritratti').glob('*_chiusi.webp'))
    T = {n: occhi(n) for n in N}
    righe = ''.join(f"  {n}: {O},\n" for n, O in T.items())
    (R / 'src/data/palpebre.js').write_text(f"// Dove stanno gli occhi dei ritratti che hanno la versione a occhi chiusi: da x, a x, da y, a y, su 600x700. Lo scrive tools/palpebre.py: non modificare a mano.\nexport const PALPEBRE = {{\n{righe}}};\n")
    if len(sys.argv) > 1:
        U = ['', '_sorriso', '_arrabbiato', '_triste']
        F = Image.new('RGB', (4 * 5 * 100, (len(N) + 3) // 4 * 104), (90, 90, 120))
        for i, n in enumerate(N):
            c = apri(n + '_chiusi')
            L = [apri(n)] + [chiudi(apri(n + u), c, T[n]) for u in U if (R / f'ritratti/{n}{u}.webp').exists()]
            for j, im in enumerate(L):
                q = im.crop((240, 190, 470, 420)).resize((100, 100))
                F.paste(q, ((i % 4 * 5 + j) * 100, i // 4 * 104), q)
        F.save(sys.argv[1])
    print(len(N), 'volti')
