"""Membuat assets/suara/sentuh/ (kalimat yang menyebut tombol keyboard, versi HP) dan assets/suara/tanpa_nama/: rekaman pengganti untuk setiap kalimat yang menyebut "Jaka".
Dipakai game bila pemain memilih nama lain. Berkas yang sudah ada dilewati.
Jalankan dari folder game: python alat/suara_tanpa_nama.py <folder skrip suara Antigravity (berisi gen_all_voices.py)>
"""
import asyncio, json, os, re, sys

sys.path.insert(0, sys.argv[1])
import gen_all_voices as g

KHUSUS = {
    'empu_01': 'Kau sudah bangun rupanya.',
    'empu_22': 'Syukurlah kau selamat. Semalam altar candi dirampok, dan Buto Ijo terluka saat menjaganya.',
    'empu_25': 'Kau pulang... dan ketiga batu itu ada bersamamu.',
    'empu_33': 'Syukurlah kau datang. Ada kabar dari Kotaraja — arca batu Ki Durgasana retak semalam.',
    'mbok_01': 'Ayahmu mencarimu, Le. Ia ada di dekat tungkunya.',
    'mbok_02': 'Oh, anak Empu Wira. Kemarilah, Le.',
    'arga_01': 'Jadi kau anak pandai besi dari Wanagiri. Pak Nara mengirim kabar lewat burung merpati.',
    'patih_01': 'Berhenti! ...Tunggu. Dua batu yang bercahaya di tasmu itu... kau pasti anak pandai besi itu.',
    'raja_01': 'Pintu istana selalu terbuka untukmu, anak Wanagiri.',
    'dalang_07': 'Malam ini aku memainkan lakon baru, tentang tiga batu pamor. Penontonnya penuh terus!',
    'prajurit_istana_02': 'Hormat! Gerbang sudah aman.',
    'samosir_11': 'Semangat, Kak! Aku pukul gongnya paling keras supaya Batara Kala tersedak!',
    'rangda_02': 'Barong melangkah di sampingmu dan menyalakan perisai cahaya emas di lantai. "Berdirilah di dalam perisaiku lalu tebas saat kutukannya datang!"',
}

# Harus sama dengan tulisannya di petunjukSentuh (js/game.js).
SENTUH = {
    'saudagar_03.mp3': ('saudagar', 'Sentuh tombol Tas untuk membuka tas, dan gambar makanan untuk cepat memakan bekalmu.'),
}

peta = json.loads(re.search(r'const PETA = (\{[\s\S]*?\});', open('js/suara_npc.js', encoding='utf-8').read())[1])
g.OUT_DIR = os.path.join('assets', 'suara', 'tanpa_nama')
os.makedirs(g.OUT_DIR, exist_ok=True)
tugas = []
for kunci, berkas in peta.items():
    tokoh, kalimat = kunci.split('|', 1)
    if not re.search(r'\bJaka\b', kalimat):
        continue
    baru = KHUSUS.get(berkas[:-4]) or re.sub(r', Jaka\b', '', kalimat)
    if 'Jaka' in baru:
        sys.exit(f'Tambahkan kalimat pengganti di KHUSUS untuk {berkas}: {kalimat}')
    print(berkas, '|', baru)
    tugas.append(({'voiceId': tokoh, 'line': baru}, berkas))


async def utama():
    sem = asyncio.Semaphore(3)  # lebih dari ini sering diputus layanan suara
    await asyncio.gather(*(g.process_one(sem, i, len(tugas), t, b) for i, (t, b) in enumerate(tugas)))

asyncio.run(utama())
g.OUT_DIR = os.path.join('assets', 'suara', 'sentuh')
os.makedirs(g.OUT_DIR, exist_ok=True)
for berkas, (tokoh, kalimat) in SENTUH.items():
    asyncio.run(g.process_one(asyncio.Semaphore(1), 0, 1, {'voiceId': tokoh, 'line': kalimat}, berkas))
print(len(tugas), 'rekaman siap')
