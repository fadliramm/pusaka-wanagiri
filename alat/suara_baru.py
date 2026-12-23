"""Menambah rekaman untuk dialog baru di bawah ini ke assets/suara/ dan js/suara_npc.js.
Kalimat yang sudah terdaftar dan berkas yang sudah ada dilewati. Teks harus sama persis dengan dialog di game.
Jalankan dari folder game: python alat/suara_baru.py <folder berisi gen_all_voices.py>
"""
import asyncio, json, os, re, sys

sys.path.insert(0, sys.argv[1])
import gen_all_voices as g

SAHABAT = ['Iramanya masih terngiang di telingaku. Pukulan kita terdengar sampai ke langit!',
           'Aluku sudah siap. Pukul lesungnya, kami akan mengikuti iramamu!']
BARU = {
    'mbok': [
        'Lesungnya masih sepi, Le. Gerhana hanya bisa diusir kalau semua orang memukul dalam satu irama.',
        'Ajaklah Mak Rubayah, Dayang Sumbi, dan Ratna Manggali ke lesung panjang di tengah desa.',
        'Kalau ketiganya sudah berkumpul, pukullah lesung itu dan pimpin iramanya!',
        'Belum semuanya berkumpul, Le. Cari Mak Rubayah, Dayang Sumbi, dan Ratna Manggali di sekitar alun-alun.',
        'Semua sudah memegang alu! Pukullah lesung panjang itu, Le, dan pimpin iramanya.',
        'Dengar itu, Le? Dari pesisir sampai gunung, semua memukul dalam satu irama!',
        'Ingat baik-baik ketukannya. Batara Kala hanya akan tersedak kalau tebasanmu tepat seperti tadi.',
    ],
    'rubayah': ['Menumbuk lesung? Dulu tiap subuh Mak menumbuk padi sambil menunggu Malin pulang.',
                'Tangan tua ini masih kuat, Nak. Mak akan menunggumu di samping lesung.', *SAHABAT],
    'dayang': ['Alu dan lesung? Dahulu kupukul lesung sepanjang malam agar fajar datang lebih cepat.',
               'Kali ini bukan untuk menipu siapa pun, melainkan untuk memanggil pagi yang sungguhan. Aku ikut!', *SAHABAT],
    'ratna': ['Dulu tak ada yang mau berdiri di sampingku. Sekarang kau mengajakku memukul lesung bersama semua orang?',
              'Tentu saja aku mau! Ibu pasti tersenyum mendengarnya.', *SAHABAT],
}

JS = 'js/suara_npc.js'
sumber = open(JS, encoding='utf-8', newline='').read()
blok = re.search(r'const PETA = (\{[\s\S]*?\});', sumber)
peta = json.loads(blok[1])
sumber_game = ''.join(open(f'js/{f}', encoding='utf-8').read() for f in os.listdir('js') if f.endswith('.js') and not f.startswith(('gambar_', 'suara_')))
for tokoh, kalimat in BARU.items():
    nomor = max(int(m[1]) for b in peta.values() if (m := re.fullmatch(tokoh + r'_(\d+)\.mp3', b)))
    for k in kalimat:
        if k not in sumber_game:
            sys.exit(f'Kalimat tidak ada di game: {k}')
        if f'{tokoh}|{k}' not in peta:
            nomor += 1
            peta[f'{tokoh}|{k}'] = f'{tokoh}_{nomor:02d}.mp3'
g.OUT_DIR = os.path.join('assets', 'suara')


async def utama():
    sem = asyncio.Semaphore(3)
    tugas = [({'voiceId': t, 'line': k}, peta[f'{t}|{k}']) for t, isi in BARU.items() for k in isi]
    await asyncio.gather(*(g.process_one(sem, i, len(tugas), t, b) for i, (t, b) in enumerate(tugas)))
    print(len(tugas), 'rekaman siap')

asyncio.run(utama())
isi = json.dumps(peta, ensure_ascii=False, indent=2)
if '\r\n' in sumber:
    isi = isi.replace('\n', '\r\n')
open(JS, 'w', encoding='utf-8', newline='').write(sumber[:blok.start(1)] + isi + sumber[blok.end(1):])
