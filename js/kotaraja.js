// Kotaraja: ibu kota kerajaan. Istananya terkunci oleh ilmu Ki Durgasana.
const Kotaraja = (() => {
  const T = Peta.T, W = 50, H = 40, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  fill(brick, 22, 8, 27, 13); fill(brick, 16, 14, 33, 26); fill(brick, 23, 27, 26, 36);
  fill(path, 3, 19, 49, 20); fill(path, 8, 15, 8, 18); fill(path, 39, 15, 39, 18);
  fill(path, 8, 27, 8, 29); fill(path, 39, 27, 39, 29); fill(path, 8, 28, 42, 29);
  fill(path, 16, 34, 16, 36); fill(path, 31, 34, 31, 36); fill(path, 16, 35, 31, 36);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (y <= 8 || y >= 38 || x <= 1 || (x >= 48 && y !== 19 && y !== 20)) solid[y][x] = 1;

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  const rumah = (name, tx, ty) => put(name, tx * T + 40, (ty + 4) * T + 1, [70, 26]);
  rumah('rumahMerah', 6, 11); rumah('rumahBiru', 37, 11); rumah('rumahCokelat', 6, 23); rumah('rumahMerah', 37, 23); rumah('rumahJerami', 14, 30); rumah('rumahCokelat', 29, 30);
  for (let x = 24; x < PX; x += 48) if (Math.abs(x - 400) > 96) put('tembok', x, 148, null);
  put('gerbangIstana', 400, 156, [156, 24]);
  put('beringin', 312, 330, [28, 12]); put('beringin', 488, 330, [28, 12]);
  put('pedati', 62, 298, [54, 12]);
  put('lapak', 208, 290, [52, 12]); put('lapakLaut', 306, 416, [52, 12]);
  put('papanInap', 690, 246, [6, 4]);
  put('kelir', 640, 520, [58, 12]);
  put('sumur', 440, 408, [26, 12]);
  for (const [x, y] of [[340, 210], [460, 210], [266, 230], [534, 230], [266, 426], [534, 426], [360, 520], [440, 520]]) put('obor', x, y, [6, 4]);
  for (const [x, y] of [[190, 242], [580, 242], [190, 434], [210, 546], [560, 546], [682, 434]]) put('gentong', x, y, [10, 6]);
  for (const [x, y] of [[60, 230], [230, 210], [570, 210], [740, 240], [60, 420], [230, 420], [740, 440], [90, 540], [720, 580], [340, 590], [460, 590]]) put(x % 20 ? 'pohonA' : 'pohonB', x, y, [10, 6]);
  for (const [x, y] of [[230, 380], [570, 440], [100, 500], [720, 350]]) put('semak', x, y, [16, 6]);
  const r = Sprites.rng(123);
  for (let x = 8; x < PX; x += 24) put(r() < 0.5 ? 'pohonA' : 'pohonB', x + r() * 6, PY - 2 + r() * 8, null);
  for (let y = 184; y < PY; y += 25) { put('pohonB', 10 + r() * 8, y, null); if (y < 290 || y > 350) put('pohonA', PX - 10 - r() * 6, y, null); }

  const npcs = [
    { id: 'kusir4', name: 'Pak Kusir', x: 104, y: 294, dir: 'down', bicara: s => Layanan.pedati(s, 'kotaraja') },
    { id: 'patih', name: 'Patih Wirabumi', x: 400, y: 262, dir: 'down', bicara(s) {
      if (s.quest <= 22) return {
        lines: ['Berhenti! ...Tunggu. Dua batu yang bercahaya di tasmu itu... kau pasti Jaka.', 'Tiga hari lalu Ki Durgasana masuk ke istana. Baginda Raja kini duduk diam seperti boneka.', 'Gerbangnya terkunci oleh ilmu hitam. Seratus prajuritku tak sanggup menggesernya.',
          'Ilmu itu berasal dari Pelataran Seribu Candi, di timur kota. Konon arca Roro Jonggrang di sana masih bisa berbicara.', 'Temuilah ia, Jaka. Aku harus berjaga di sini.'],
        after() { s.quest = 23; },
      };
      if (s.quest < 25) return { lines: ['Pelataran Seribu Candi ada di timur. Hati-hati, arca prajurit di sana bisa bangun.', 'Perisai mereka kuat di depan. Tunggu mereka menebas, lalu serang saat lengah.'] };
      if (s.quest === 25) return { lines: ['Kau membawa mantranya? Gerbang istana ada di belakangku. Semoga leluhur menyertaimu, Jaka!'] };
      return { lines: ['Baginda sudah sadar kembali! Seluruh Kotaraja berutang budi kepadamu.', ...(s.quest === 26 ? ['Pulanglah dulu ke Wanagiri. Ayahmu pasti menunggu.'] : [])] };
    } },
    { id: 'raja', name: 'Baginda Raja', x: 440, y: 270, dir: 'down', muncul: s => s.quest >= 26, bicara: s => ({ lines: s.quest === 26
      ? ['Rasanya seperti bangun dari mimpi yang panjang. Terima kasih, anak pandai besi.', 'Mintalah apa saja: emas, tanah, atau jabatan di istana.', 'Jaka: "Hamba hanya ingin mengembalikan batu-batu ini, Baginda. Lalu pulang."', 'Ha! Durgasana menginginkan segalanya dan kehilangan semuanya. Kau tidak meminta apa-apa. Pulanglah dengan kehormatan, Jaka.']
      : ['Pintu istana selalu terbuka untukmu, Jaka dari Wanagiri.'] }) },
    { id: 'tanjung', name: 'Juragan Tanjung', x: 208, y: 276, dir: 'down', range: 36, bicara: () => ({
      lines: ['Sate hangat, rompi kuat! Barang terbaik di seluruh kerajaan.'], senyap: true,
      after(api) { api.tas.bukaToko('Lapak Juragan Tanjung', ['nasi', 'wedang', 'sate', 'jamu'], ['rompi', 'terompah', 'jimat', 'tas']); },
    }) },
    { id: 'laras', name: 'Mbak Laras', x: 662, y: 256, dir: 'down', bicara: s => Layanan.penginapan(s, 'Penginapan Mbak Laras', 'Selamat datang di Kotaraja! Kasurnya kapuk asli, dan jendelanya menghadap istana.') },
    { id: 'dalang', name: 'Ki Dalang', x: 596, y: 516, dir: 'down', bicara(s) {
      if (s.gunungan) return { lines: ['Malam ini aku memainkan lakon baru: "Jaka dan Tiga Batu Pamor". Penontonnya penuh terus!'] };
      if (s.wayang >= 3) return {
        lines: ['Ketiga wayangku kembali! Sekarang lakonnya bisa dimainkan utuh.', 'Terimalah berkah gunungan ini. Ia lambang awal dan akhir semua cerita.', 'Cahaya gunungan meresap ke golok Jaka. Kekuatannya bertambah satu!'],
        after() { s.gunungan = true; },
      };
      return { lines: ['Tiga wayang kulitku hilang saat dukun itu datang. Tertiup angin hitam!', `Satu jatuh di kota ini, satu di pelataran candi, satu lagi masuk ke istana. ${s.wayang ? `Kau sudah menemukan ${s.wayang}.` : 'Tolong carikan, Nak.'}`] };
    } },
    { id: 'petani', name: 'Pedagang Ikan', x: 306, y: 402, dir: 'down', range: 36, bicara: s => ({ lines: [s.quest >= 26 ? 'Pasar ramai lagi! Ikan dari Karang Segara datang tiap pagi.' : 'Pasar sepi sekali sejak istana terkunci. Semua orang takut keluar rumah.'] }) },
    { id: 'prajurit', name: 'Prajurit Istana', x: 340, y: 236, dir: 'down', spear: true, bicara: s => ({ lines: [s.quest >= 26 ? 'Hormat, Jaka! Gerbang sudah aman.' : 'Kadang terdengar suara tawa dari balik gerbang. Bulu kudukku berdiri.'] }) },
  ];

  const spots = [
    { name: 'Gerbang Istana', x: 400, y: 158, range: 30, aksi(s, api) { if (s.quest < 25) return false; if (s.quest === 25 && !s.gerbang) { s.gerbang = true; api.bunyi('geser'); api.pesan('Jaka membaca mantra Jonggrang. Gerbangnya terbuka!'); } api.pindah('istana'); return true; },
      bicara: () => ({ lines: ['Gerbang besar ini dingin seperti es. Asap ungu merembes dari celahnya, dan daunnya tak bergerak sedikit pun.'] }) },
    { name: 'Sumur Kota', x: 440, y: 408, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air sumur yang sejuk. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } } : { lines: ['Sumur tua di tengah kota. Airnya tak pernah kering.'] } },
    { name: 'Panggung Wayang', x: 650, y: 522, range: 26, bicara: s => ({ lines: [s.gunungan ? 'Bayangan Jaka, Buto Ijo, dan seekor anjing batu menari di balik kelir.' : 'Kelirnya terpasang, tapi kotak wayangnya hampir kosong.'] }) },
  ];
  const harta = Peta.harta(put, spots, [
    { jenis: 'wayang', id: 'wayang1', x: 60, y: 580 }, { jenis: 'peti', id: 'kotaA', x: 740, y: 540, koin: 30 }, { jenis: 'pisang', id: 'kota1', x: 150, y: 580 },
  ]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  let segel = true;
  return {
    id: 'kotaraja', nama: 'Kotaraja', T, W, H, PX, PY, solid, walls, objects, npcs, spots, harta,
    chickens: [[260, 500], [700, 330]].map(([x, y]) => ({ x, y, hx: x, hy: y })),
    enemies: [], sparkles: [], desaAsal: 'kotaraja', inap: { x: 640, y: 270, dir: 'down' },
    start: { x: 112, y: 324, dir: 'right' }, dari: { pelataran: { x: 774, y: 326, dir: 'left' }, istana: { x: 400, y: 178, dir: 'down' } },
    keluar: p => p.x > PX - 12 ? 'pelataran' : null,
    saatMasuk(s) { if (s.quest === 21) s.quest = 22; segel = s.quest < 25; },
    drawGround: () => Peta.ground(petak, 'desa'),
    // asap ungu di gerbang selama masih tersegel
    gambarAtas(g, time) {
      if (!segel) return;
      for (let i = 0; i < 16; i++) { const f = (time * 0.35 + i * 0.29) % 1, z = 4 + Math.round(f * 6); g.fillStyle = `rgba(${i % 2 ? '142,84,190' : '92,52,140'},${0.55 * (1 - f)})`; g.fillRect(Math.round(384 + (i * 29) % 34 + Math.sin(time * 2 + i) * 4), Math.round(152 - f * 48), z, z); }
    },
  };
})();
