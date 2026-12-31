#!/usr/bin/env python3
"""Prepara i ritratti anime per il gioco: PNG trasparenti 720x840 -> ritratti/*.webp, e scrive l'elenco src/data/ritratti.js.
Uso: python3 tools/ritratti.py <cartella dei PNG> [altre cartelle]. Nomi: <id>.png e <id>_<umore>.png, con id di looks.js. Serve Pillow."""
import re, sys
from pathlib import Path
from PIL import Image

UMORI = ['sorriso', 'triste', 'sorpreso', 'arrabbiato', 'chiusi']
R = Path(__file__).resolve().parent.parent
OUT = R / 'ritratti'
LOOKS = set(re.findall(r"(?:^\s*|LOOKS\.|[{,]\s*)([A-Za-z0-9]+)\s*[:=]\s*(?:\{[^\n]*?(?:skin|robot|\.\.\.)|V\()", '\n'.join(p.read_text() for p in (R / 'src/data').glob('*.js')), re.M))

OUT.mkdir(exist_ok=True)
for cartella in sys.argv[1:]:
    for f in sorted(Path(cartella).glob('*.png')):
        nome, _, umore = f.stem.partition('_')
        if nome not in LOOKS or umore and umore not in UMORI:
            print('ignorato:', f.name); continue
        im = Image.open(f).convert('RGBA')
        if im.size != (720, 840):
            print('misura diversa da 720x840:', f.name, im.size); continue
        im.resize((600, 700), Image.LANCZOS).save(OUT / f'{f.stem}.webp', quality=86, method=6)

elenco = {f.stem: [] for f in sorted(OUT.glob('*.webp')) if '_' not in f.stem}
for f in sorted(OUT.glob('*_*.webp')):
    nome, umore = f.stem.split('_')
    if nome in elenco: elenco[nome].append(umore)
righe = ''.join(f"  {k}: [{', '.join(repr(u) for u in v)}],\n" for k, v in elenco.items())
(R / 'src/data/ritratti.js').write_text(f"// Ritratti anime disponibili in ritratti/, con i loro umori. Lo scrive tools/ritratti.py: non modificare a mano.\nexport const ANIME = {{\n{righe}}};\n")
print(len(elenco), 'volti,', sum(map(len, elenco.values())), 'umori,', sum(f.stat().st_size for f in OUT.glob('*.webp')) // 1024, 'KB')
