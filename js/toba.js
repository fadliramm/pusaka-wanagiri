// Bab 5 — Desa Tepi Danau Toba: rumah adat Batak, dermaga solu, dan air danau yang terus naik.
const Toba = (() => {
  const T = Peta.T, W = 48, H = 36, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  // Jalan desa & dermaga
  fill(path, 22, 0, 23, 25);
  fill(path, 5, 16, 41, 17);
  fill(path, 12, 11, 13, 16);
  fill(path, 35, 11, 36, 16);
  fill(path, 15, 18, 16, 24);
  fill(path, 32, 18, 33, 24);
  fill(brick, 19, 14, 26, 19);

  // Danau Toba di sisi selatan (air tenang berkabut)
  for (let x = 0; x < W; x++) {
    const tepi = 26 + Math.round(Math.sin(x / 7) * 1.1);
    fill(water, x, tepi, x, H - 1);
  }
  fill(bridge, 22, 25, 23, 30);
  fill(bridge, 20, 29, 25, 30);
  // Ladang tepi danau yang mulai tergenang sebelum Bab 5 selesai
  for (const x of [7, 11, 36, 40]) fill(sawah, x, 21, x + 2, 23);

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (water[y][x] && !bridge[y][x]) solid[y][x] = 1;
    if ((y < 4 && (x < 21 || x > 24)) || x < 2 || x >= W - 2) solid[y][x] = 1;
  }

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  // 4 Rumah Batak + 2 Lumbung
  put('rumahBatak', 148, 162, [68, 28]);
  put('rumahBatak', 524, 162, [68, 28]);
  put('rumahBatak', 178, 356, [68, 28]);
  put('rumahBatak', 536, 356, [68, 28]);
  put('lumbungBatak', 256, 154, [48, 22]);
  put('lumbungBatak', 626, 242, [48, 22]);

  // Lapak, penginapan, sumur, perahu solu
  put('lapak', 300, 236, [44, 14]);
  put('papanInap', 506, 368, [12, 8]);
  put('sumur', 432, 294, [24, 12]);
  put('solu', 120, 444, null);
  put('solu', 304, 514, null);
  put('solu', 454, 506, null);
  put('solu', 610, 466, null);

  for (const [x, y] of [[336, 98], [400, 98], [308, 222], [430, 222], [332, 424], [404, 424]]) put('obor', x, y, [6, 4]);
  for (const [x, y] of [[218, 174], [478, 174], [244, 364], [596, 364]]) put('gentong', x, y, [10, 6]);
  for (const [x, y] of [[96, 212], [278, 198], [456, 188], [678, 188], [76, 316], [682, 316], [92, 404], [648, 404]]) put('pinusToba', x, y, [10, 6]);
  for (const [x, y] of [[156, 292], [476, 296], [630, 386], [286, 398]]) put('batu', x, y, [12, 6]);

  // Batas pinus di utara, barat, dan timur
  const r = Sprites.rng(505);
  for (let x = 10; x < PX; x += 24) {
    if (Math.abs(x - 368) < 38) continue;
    put('pinusToba', x + r() * 6, 54 + r() * 6, null);
    put('pinusToba', x + 10, 74 + r() * 5, null);
  }
  for (let y = 104; y < 420; y += 26) {
    put('pinusToba', 12 + r() * 6, y, null);
    put('pinusToba', PX - 12 - r() * 6, y, null);
  }

  const npcs = [
    { id: 'pelautToba', name: 'Pak Sitorus', x: 112, y: 248, dir: 'down', bicara: s => Layanan.pedati(s, 'toba') },
    { id: 'samosir', name: 'Samosir', x: 382, y: 318, dir: 'down', bicara(s) {
      if (s.quest <= 28) return {
        lines: [
          'Kakak dari jauh, ya? Lihat danau itu... tiap pagi airnya naik sejengkal.',
          'Ladang kami sudah tergenang. Kata orang, ada naga marah di bawah air, tapi aku tahu itu bukan monster.',
          'Ibuku hilang sejak Ayah membentakku dan melanggar janjinya. Aku cuma ingin bilang aku kangen Ibu.',
          'Bicaralah dengan Ayahku, Pak Toba, di depan rumah timur laut. Ia tidak pernah mau melihat ke danau lagi.',
        ],
        after() { s.quest = 29; },
      };
      if (s.quest === 29) return { lines: ['Ayahku ada di depan rumah timur laut. Tolong ajak ia bicara pelan-pelan, ya, Kak.'] };
      if (s.quest === 30) return {
        lines: [
          'Itu... tiga sisik emas Ibu! Dulu Ibu menyimpannya di dekat bantal supaya aku tidak takut gelap.',
          'Jaka: "Sisik ini hangat, Samosir. Air di hulu mulai bergetar dan gua bawah danau terbuka."',
          'Bawalah sisik ini turun ke gua di utara hutan pinus, Kak. Tolong sampaikan... aku tidak pernah marah kepada Ibu.',
        ],
        after() { s.quest = 31; },
      };
      if (s.quest === 31) return { lines: ['Gua dasar danau ada di ujung utara Hulu Pinus. Hati-hati dengan arus airnya, Kak!'] };
      if (s.quest === 32) return { lines: ['Airnya berhenti naik! Cepat beri tahu Ayahku di rumah timur laut, Kak!'] };
      return { lines: ['Tadi pagi seekor ikan emas melompat tinggi di depan dermaga. Aku melambai, dan ia membalas dengan percikan air!'] };
    } },
    { id: 'toba', name: 'Pak Toba', x: 524, y: 204, dir: 'down', bicara(s) {
      if (s.quest < 29) return { lines: ['Air danau makin tinggi... Maaf, Nak. Anakku Samosir ada di dekat alun-alun.'] };
      if (s.quest === 29) return {
        lines: [
          'Jadi Samosir sudah bercerita kepadamu? Semua ini memang salahku, Jaka.',
          'Dulu aku menangkap ikan emas yang menjelma menjadi istriku. Ia hanya minta satu janji: jangan pernah mengungkit asal-usulnya.',
          'Suatu siang aku lupa diri karena lapar dan amarah. Aku melanggar janji itu di depan Samosir. Sejak itu istriku kembali ke air.',
          'Hutan hulu di utara menyimpan tiga sisik emas kenangan kami. Carilah ketiganya, mungkin ia mau mendengar kita lagi.',
          ...(s.sisik >= 3 ? ['Jaka: "Ketiganya sudah kutemukan, Pak. Akan kutunjukkan kepada Samosir."'] : []),
        ],
        // Sisik bisa saja sudah diambil sebelum tugas ini diberikan.
        after() { if (s.sisik >= 3) s.quest = 30; },
      };
      if (s.quest === 30) return { lines: ['Kau sudah menemukan ketiga sisik emasnya! Tunjukkan dulu kepada Samosir, ia pasti sangat merindukannya.'] };
      if (s.quest === 31) return { lines: ['Katakan kepadanya aku tidak meminta dimaafkan begitu saja... aku hanya ingin meminta maaf dengan sungguh-sungguh.'] };
      if (s.quest === 32) return {
        lines: [
          'Gemuruh dari dasar danau sudah berhenti... kau bertemu dengannya, Jaka?',
          'Jaka: "Ia tidak lagi marah, Pak Toba. Ia hanya menunggu satu janji yang benar-benar ditepati: jaga Samosir baik-baik."',
          'Pak Toba menatap danau dengan mata berkaca-kaca. "Maafkan aku... kali ini aku tidak akan ingkar lagi."',
          'Permukaan danau berkilau keemasan, lalu perlahan surut kembali ke tepian. Seberkas cahaya hangat hinggap di telapak tangan Jaka.',
          'Jaka menerima Cahaya Janji!',
        ],
        after() { s.quest = 33; s.cahayaJanji = true; },
      };
      return { lines: [s.quest === 33 ? 'Ladang kami mulai kering lagi. Terima kasih, Jaka! Pak Sitorus di barat desa bisa menyeberangkanmu menuju Desa Girah untuk mencari Cahaya Welas.' : 'Ladang kami mulai kering lagi. Terima kasih, Jaka. Hari ini aku dan Samosir mau menanam jagung bersama.'] };
    } },
    { id: 'ompung', name: 'Ompung Boru', x: 300, y: 254, dir: 'down', range: 36, bicara: () => ({
      lines: ['Ikan arsik hangat, wedang jahe, bekal lengkap untuk turun ke danau!'], senyap: true,
      after(api) { api.tas.bukaToko('Lapak Ompung Boru', ['ikan', 'ubi', 'wedang', 'jamu'], ['rompi', 'jimat', 'tas']); },
    }) },
    { id: 'poltak', name: 'Bang Poltak', x: 536, y: 392, dir: 'down', bicara: s => Layanan.penginapan(s, 'Penginapan Bang Poltak', 'Kabut pagi di Danau Toba dingin sekali. Istirahatlah dulu supaya tenagamu penuh.') },
    { id: 'tiur', name: 'Kak Tiur', x: 178, y: 392, dir: 'down', bicara(s) {
      if (s.ulosBerkah) return { lines: ['Ulos itu kini menghangatkan hatimu di perjalanan jauh. Hati-hati selalu, Jaka!'] };
      if (s.benang >= 3) return {
        lines: [
          'Ketiga gulung benang ulosku kembali! Warna merah, hitam, dan putihnya masih utuh.',
          'Terimalah selendang ulos kecil ini sebagai doa keselamatan dari tepi danau.',
          'Nyawa Jaka bertambah satu bunga melati!',
        ],
        after() { s.ulosBerkah = true; s.maks++; s.nyawa = s.maks; },
      };
      return { lines: ['Tiga gulung benang ulos pusakaku hanyut saat air naik.', `Satu tersangkut di desa ini, satu di hulu pinus, satu lagi masuk ke gua danau. ${s.benang ? `Kau sudah menemukan ${s.benang}.` : 'Tolong carikan ya, Jaka.'}`] };
    } },
  ];

  const spots = [
    { name: 'Sumur Desa Toba', x: 432, y: 306, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air mata air tepi danau yang sejuk. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Airnya jernih dan berbau harum pinus.'] } },
    { name: 'Dermaga Solu', x: 368, y: 472, range: 28, bicara: s => ({ lines: [s.quest >= 33
      ? 'Air Danau Toba kini tenang dan jernih. Pantulan awan pagi tampak jelas di permukaannya.'
      : 'Riak danau bergejolak gelisah. Di kejauhan terlihat kilau sisik emas di bawah air.'] }) },
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'benang', id: 'benang1', x: 642, y: 374 },
    { jenis: 'peti', id: 'tobaA', x: 96, y: 368, koin: 35 },
    { jenis: 'pisang', id: 'toba1', x: 248, y: 374 },
  ]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'toba', nama: 'Desa Tepi Danau', T, W, H, PX, PY, solid, walls, objects, npcs, spots, harta,
    chickens: [[220, 310], [450, 330], [580, 290]].map(([x, y]) => ({ x, y, hx: x, hy: y })),
    enemies: [], sparkles: Peta.kilau(petak, 140, r), desaAsal: 'toba', inap: { x: 516, y: 398, dir: 'down' },
    start: { x: 112, y: 272, dir: 'right' }, dari: { hulu: { x: 368, y: 34, dir: 'down' } },
    keluar: p => p.y < 14 ? 'hulu' : null,
    saatMasuk(s) { if (s.quest === 27) s.quest = 28; },
    drawGround: () => Peta.ground(petak, 'gunung', R => { Peta.papan(R, 22, 25, 23, 30); Peta.papan(R, 20, 29, 25, 30); }),
  };
})();
