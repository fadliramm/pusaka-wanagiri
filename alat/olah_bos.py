# Mengubah lukisan bos berlatar magenta menjadi PNG tembus pandang, lalu menanamnya ke js/gambar_bos.js.
# Pakai: python alat/olah_bos.py <folder berisi buto_jalan.jpg, buto_serang.jpg, ...>   (tanpa folder: hanya menanam ulang)
import base64, io, re, sys
from pathlib import Path
from PIL import Image
AKAR = Path(__file__).resolve().parent.parent
HD = AKAR / 'assets' / 'hd'
UKURAN = 512

MUSUH = {'tuyul', 'leak', 'kepiting', 'awak', 'lutung', 'banaspati', 'arca', 'silumanIkan', 'celuluk', 'bajangLaut', 'bayangKala'}

def hapus_hijau(im):
    im = im.convert('RGB'); hasil = []
    for r, g, b in im.get_flattened_data() if hasattr(im, 'get_flattened_data') else im.getdata():
        m = g - max(r, b)
        if m <= 24: hasil.append((r, g, b, 255)); continue
        a = 1 - min(1, (m - 24) / 190)
        if a < 0.06: hasil.append((0, 0, 0, 0)); continue
        r, b = (max(0, min(255, round(c / a))) for c in (r, b))
        hasil.append((r, min(g, max(r, b)), b, round(a * 255)))
    o = Image.new('RGBA', im.size); o.putdata(hasil); return o

def hapus_latar(im):
    im = im.convert('RGB'); hasil = []
    r, g, b = im.getpixel((4, 4))
    if g > 180 and r < 120 and b < 120: return hapus_hijau(im)
    for r, g, b in im.get_flattened_data() if hasattr(im, 'get_flattened_data') else im.getdata():
        m = min(r, b) - g
        if m <= 24: hasil.append((r, g, b, 255)); continue
        a = 1 - min(1, (m - 24) / 190)
        if a < 0.06: hasil.append((0, 0, 0, 0)); continue
        # buang sisa warna magenta di tepi
        r, b = (max(0, min(255, round((c - (1 - a) * 255) / a))) for c in (r, b)); g = min(255, round(g / a))
        t = max(g, min(r, b) if min(r, b) <= g + 24 else g)
        hasil.append((min(r, t + 40), g, min(b, t), round(a * 255)))
    o = Image.new('RGBA', im.size); o.putdata(hasil); return o

if len(sys.argv) > 1:
    for f in sorted(Path(sys.argv[1]).glob('*_*.jpg')) + sorted(Path(sys.argv[1]).glob('*_*.png')):
        nama = f.stem.split('_')[0]; awalan = 'musuh' if nama in MUSUH else 'bos'
        u = 160 if f.stem.endswith('_benda') else 256 if nama in MUSUH else UKURAN  # benda kecil seperti jangkar
        tujuan = HD / f'{awalan}_{f.stem}.png'
        if tujuan.exists() and tujuan.stat().st_mtime > f.stat().st_mtime: continue  # sudah diolah
        o = hapus_latar(Image.open(f)).resize((u, u), Image.LANCZOS)
        o = o.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG)  # berkas jauh lebih kecil
        o.save(tujuan, optimize=True); print(f.stem)
baris, ukuran = [], []
for f in sorted(HD.glob('bos_*.png')) + sorted(HD.glob('musuh_*.png')):
    k = f.stem.split('_', 1)[1]
    kotak = Image.open(f).convert('RGBA').getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox()
    ukuran.append(f"  {k}: [{', '.join(map(str, kotak))}],")
    baris.append(f"  {k}: 'data:image/png;base64,{base64.b64encode(f.read_bytes()).decode()}',")
(AKAR / 'js' / 'gambar_bos.js').write_text('// Lukisan bos yang ditanam langsung supaya game bisa dibuka dengan klik ganda.\n// Dibuat oleh alat/olah_bos.py; jangan diubah dengan tangan.\nconst GAMBAR_BOS = {\n' + '\n'.join(baris) + '\n};\n// Batas badan pada tiap gambar: [kiri, atas, kanan, bawah]\nconst UKURAN_BOS = {\n' + '\n'.join(ukuran) + '\n};\n', encoding='utf-8', newline='\n')
