# Converte le illustrazioni dei racconti (PNG 768 x 1152) in quadri/*.webp. Uso: python3 tools/illustrazioni.py file.png ... (il nome prima del trattino è la scena)
import sys, os
from PIL import Image
for f in sys.argv[1:]:
    n = os.path.basename(f)[:-4].split('-')[0]; Image.open(f).convert('RGB').save(f'quadri/{n}.webp', quality=84, method=6); print(n, os.path.getsize(f'quadri/{n}.webp') // 1024, 'KB')
