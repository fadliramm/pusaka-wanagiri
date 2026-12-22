// Bab 5 — Gua Dasar Danau: teka-teki 3 pintu air yang menaik-turunkan permukaan air, dan ruang Naga Danau.
const Dasar = (() => {
  const T = Peta.T, W = 44, H = 60, PX = W * T, PY = H * T, CX = 352;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const lantai = grid(), solid = grid();

  // Ruang masuk selatan, 3 sub-ruang teka-teki pintu air, lorong utara, dan ruang bos (x=192..512, y=64..320)
  fill(lantai, 18, 49, 25, 58); // ruang masuk selatan
  fill(lantai, 21, 46, 22, 49); // lorong masuk ke teka-teki
  fill(lantai, 12, 41, 31, 45); // sub-ruang selatan (Pintu Air Barat)
  fill(lantai, 14, 36, 15, 40); // Kanal Barat
  fill(lantai, 10, 31, 17, 35); // sub-ruang barat (Pintu Air Timur + peti + benang)
  fill(lantai, 21, 35, 22, 40); // Kanal Tengah
  fill(lantai, 20, 29, 28, 34); // sub-ruang utara (Pintu Air Utara + gentong)
  fill(lantai, 21, 20, 22, 28); // lorong menuju ruang bos
  fill(lantai, 12, 4, 31, 19);  // ruang bos Naga Danau
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!lantai[y][x]) solid[y][x] = 1;

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);

  // ---------- TEKA-TEKI 3 PINTU AIR ----------
  // Pintu 0 (Barat) buka -> Kanal Barat surut (bisa ke sub-ruang barat & Pintu 1), Kanal Tengah tergenang.
  // Pintu 0 tutup & Pintu 1 buka -> Kanal Tengah surut (bisa ke sub-ruang utara & Pintu 2).
  // Pintu 2 buka -> Gerbang menuju Ruang Naga Danau terbuka permanen!
  const KANAL = [
    { id: 'barat',  x: 224, y: 576, w: 32, h: 80 },
    { id: 'tengah', x: 336, y: 560, w: 32, h: 96 },
  ];
  const kanalWalls = KANAL.map(k => ({ x: k.x, y: k.y, w: k.w, h: k.h, aktif: true }));
  for (const w of kanalWalls) walls.push(w);

  const pintuBos = Peta.penghalang(objects, walls, put('pintuBatu', CX, 386, [32, 16]));
  const pintuPuzzle = [
    { idx: 0, nama: 'Pintu Air Barat',  x: 296, y: 694, o: put('pintuAir', 296, 694, [24, 14]) },
    { idx: 1, nama: 'Pintu Air Timur',  x: 224, y: 526, o: put('pintuAir', 224, 526, [24, 14]) },
    { idx: 2, nama: 'Pintu Air Utara',  x: 352, y: 498, o: put('pintuAir', 352, 498, [24, 14]) },
  ];

  // Dua Pintu Air di ruang bos (untuk menyurutkan kolam arena agar Naga Danau terdampar!)
  const pintuArena = [
    { idx: 0, x: 224, y: 204, buka: false, t: 0, o: put('pintuAir', 224, 204, [24, 14]) },
    { idx: 1, x: 480, y: 204, buka: false, t: 0, o: put('pintuAir', 480, 204, [24, 14]) },
  ];

  for (const [x, y] of [[296, 840], [408, 840], [216, 680], [488, 680], [180, 514], [428, 492], [236, 286], [468, 286], [236, 108], [468, 108]]) {
    put('oborCandi', x, y, [8, 4]); lampu.push({ x, y: y - 22, r: 58 });
  }
  put('gentong', 416, 854, [10, 6]);
  put('gentong', 420, 516, [10, 6]);

  let stPintu = [false, false, false];
  let surutArena = 0;

  function segarkanAir(s) {
    if (!Array.isArray(s.airPintu) || s.airPintu.length < 3) s.airPintu = [false, false, false];
    stPintu = s.airPintu;
    for (const p of pintuPuzzle) p.o.img = stPintu[p.idx] ? Sprites.pintuAirBuka : Sprites.pintuAirTutup;
    // Kanal Barat surut jika Pintu 0 terbuka (atau sudah tembus permanen)
    const baratTergenang = !s.pintuDanau && !stPintu[0];
    // Kanal Tengah surut jika (Pintu 0 tutup & Pintu 1 buka) atau sudah tembus permanen
    const tengahTergenang = !s.pintuDanau && !(stPintu[1] && !stPintu[0]);
    kanalWalls[0].w = baratTergenang ? KANAL[0].w : 0;
    kanalWalls[1].w = tengahTergenang ? KANAL[1].w : 0;
    pintuBos.atur(!s.pintuDanau);
  }

  function aturPintuArena(p, buka, lama = 0) {
    p.buka = buka; p.t = lama;
    p.o.img = buka ? Sprites.pintuAirBuka : Sprites.pintuAirTutup;
    p.o.kilau = buka ? 0.25 : 0;
  }

  const airSejuk = (x, y) => ({ name: 'Gentong Air Jernih', x, y, range: 24, bicara: s => s.nyawa < s.maks
    ? { lines: ['Jaka meminum air mata air danau. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
    : { lines: ['Air mata air danau yang dingin dan jernih. Kembalilah ke sini kalau terluka.'] } });

  const spots = [
    airSejuk(416, 856), airSejuk(420, 518),
    { name: 'Prasasti Air', x: 312, y: 796, range: 24, bicara: () => ({ lines: [
      '"Buka pintu barat untuk menyurutkan arus sisi kiri."',
      '"Tutup kembali pintu barat setelah pintu timur dibuka, maka jalan tengah akan mengering."',
    ] }) },
    ...pintuPuzzle.map(p => ({
      name: p.nama, x: p.x, y: p.y + 4, range: 28,
      aksi(s, api) {
        if (!Array.isArray(s.airPintu) || s.airPintu.length < 3) s.airPintu = [false, false, false];
        if (p.idx === 2 && s.pintuDanau) return false;
        s.airPintu[p.idx] = !s.airPintu[p.idx];
        api.bunyi('geser'); api.guncang(0.18);
        if (p.idx === 2 && s.airPintu[2]) {
          s.pintuDanau = true;
          api.bunyi('penting');
          api.pesan('Air gua menyurut! Pintu menuju ruang Naga Danau terbuka!', 3.2);
        } else if (p.idx === 0) {
          api.pesan(s.airPintu[0] ? 'Pintu Air Barat terbuka: jalur barat mengering!' : 'Pintu Air Barat ditutup: arus beralih ke barat!', 2.6);
        } else if (p.idx === 1) {
          api.pesan(s.airPintu[1] ? 'Pintu Air Timur terbuka! Tutup Pintu Barat untuk mengeringkan jalan tengah.' : 'Pintu Air Timur ditutup.', 2.8);
        }
        segarkanAir(s); api.simpan();
        return true;
      },
      bicara: () => ({ lines: ['Pintu air ini sudah menyurutkan jalan ke utara.'] }),
    })),
    ...pintuArena.map(p => ({
      name: 'Pintu Air Arena', x: p.x, y: p.y + 4, range: 30,
      aksi(s, api) {
        const b = api.bos();
        if (!Naga.aktif(b) || b.state === 'lumpuh') return false;
        if (p.buka) { api.pesan('Pintu air ini sudah terbuka. Buka pintu di sisi seberang!', 1.8); return true; }
        aturPintuArena(p, true, Naga.lamaSurut(b));
        api.bunyi('geser'); api.puff(p.x, p.y - 8, '#8fe3e8', 8);
        if (pintuArena.every(q => q.buka)) {
          for (const q of pintuArena) aturPintuArena(q, false, 0);
          surutArena = Naga.SURUT;
          Naga.terdampar(b, api);
        } else {
          api.pesan('Satu pintu air terbuka! Cepat buka pintu di sisi seberang!', 2.4);
        }
        return true;
      },
      bicara: s => ({ lines: [s.quest >= 32 ? 'Pintu air ini kini diam dan air danau sudah tenang.' : 'Pintu air kayu besar. Membuka kedua sisinya bersamaan akan menyurutkan kolam arena.'] }),
    })),
  ];
  put('prasasti', 312, 794, [14, 6]);

  const harta = Peta.harta(put, spots, [
    { jenis: 'benang', id: 'benang3', x: 186, y: 546 },
    { jenis: 'peti', id: 'dasarA', x: 472, y: 696, koin: 45 },
    { jenis: 'peti', id: 'dasarB', x: 262, y: 532, barang: 'sate', n: 2 },
  ]);

  function drawGround() {
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d'), r = Sprites.rng(525);
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const di = (x, y) => y >= 0 && y < H && x >= 0 && x < W && lantai[y][x];
    R(0, 0, PX, PY, '#0d1b26');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const X = x * T, Y = y * T;
      if (di(x, y)) {
        const k = r();
        R(X, Y, 16, 16, k < 0.35 ? '#4c6270' : k < 0.72 ? '#546c7a' : '#5d7685');
        R(X, Y + 15, 16, 1, '#364854'); R(X + 15, Y, 1, 16, '#364854'); R(X, Y, 15, 1, '#6d8896');
        if (k > 0.88) { R(X + 3, Y + 9, 5, 3, '#3b705a'); R(X + 6, Y + 11, 4, 2, '#4f8c70'); }
      } else if (di(x, y + 1) || di(x, y + 2)) {
        R(X, Y, 16, 16, '#354957');
        for (let j = 0; j < 16; j += 5) { R(X, Y + j, 16, 1, '#21313d'); R(X, Y + j + 1, 16, 1, '#486273'); }
        if (di(x, y + 1)) R(X, Y + 12, 16, 4, '#18242e'); else R(X, Y, 16, 3, '#6c8a9c');
      } else if ([-1, 0, 1].some(i => [-1, 0, 1, 2].some(j => di(x + i, y + j)))) {
        R(X, Y, 16, 16, '#1b2c38'); R(X + 3, Y + 3, 10, 10, '#223645');
      }
    }
    // Kolam melingkar di ruang Naga Danau
    for (let a = 0; a < 6.28; a += 0.02) {
      R(Math.round(CX + Math.cos(a) * 66), Math.round(196 + Math.sin(a) * 46), 2, 2, '#6ed1db');
      R(Math.round(CX + Math.cos(a) * 42), Math.round(196 + Math.sin(a) * 28), 2, 2, '#e3b34f');
    }
    return c;
  }

  return {
    id: 'dasar', nama: 'Gua Dasar Danau', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu,
    malam: true, dungeon: true, gelap: 'rgba(10,24,38,.52)', terang: 92, desaAsal: 'toba', drawGround,
    pintuArena, tenang: s => s.quest >= 32,
    teksKalah: 'Ia siuman di mulut gua dasar danau. Pintu air yang sudah terbuka tetap terbuka.',
    npcs: [], chickens: [], sparkles: [],
    enemies: [
      { type: 'silumanIkan', x: 396, y: 696 },
      { type: 'silumanIkan', x: 452, y: 682 },
      { type: 'silumanIkan', x: 232, y: 552 },
    ],
    start: { x: CX, y: 906, dir: 'up' }, keluar: p => p.y > 58 * T - 6 ? 'hulu' : null,
    saatMasuk(s) {
      surutArena = 0;
      segarkanAir(s);
      for (const p of pintuArena) aturPintuArena(p, false, 0);
    },
    update(dt, api) {
      surutArena = Math.max(0, surutArena - dt);
      if (!api.main()) return;
      const b = api.bos();
      for (const p of pintuArena) if (p.t > 0) {
        p.t -= dt;
        if (p.t <= 0) { aturPintuArena(p, false, 0); api.puff(p.x, p.y - 8, '#5bbad0', 6); }
      }
      if (b && !Naga.aktif(b)) for (const p of pintuArena) if (p.buka) aturPintuArena(p, false, 0);
    },
    gambarBawah(g, time) {
      // Gambar 2 kanal teka-teki (biru bergelombang jika tergenang, batu kering jika surut)
      KANAL.forEach((k, idx) => {
        const penuh = kanalWalls[idx].w > 0;
        if (penuh) {
          g.fillStyle = '#1d5d73'; g.fillRect(k.x, k.y, k.w, k.h);
          g.fillStyle = '#2d8299'; g.fillRect(k.x + 3, k.y + 3, k.w - 6, k.h - 6);
          g.fillStyle = 'rgba(180,242,248,.55)';
          for (let y = k.y + 8; y < k.y + k.h - 8; y += 16) {
            const ox = Math.round(Math.sin(time * 3 + y * 0.1) * 6);
            g.fillRect(k.x + 12 + ox, y, k.w - 28, 2);
          }
        } else {
          g.fillStyle = '#6c7c85'; g.fillRect(k.x, k.y, k.w, k.h);
          g.fillStyle = '#8b9ba3';
          for (let y = k.y + 6; y < k.y + k.h - 6; y += 18) g.fillRect(k.x + 6, y, k.w - 12, 12);
        }
      });
      // Efek air arena menyurut saat Naga terdampar
      if (surutArena > 0) {
        const a = Math.min(1, surutArena * 0.8) * 0.35;
        g.fillStyle = `rgba(184, 242, 245, ${a})`;
        g.fillRect(198, 72, 308, 240);
      }
    },
    bos: {
      modul: null, pintu: pintuBos, nama: 'Naga Danau', selesai: s => s.quest >= 32,
      potret: Sprites.naga.raung, potretKalah: Sprites.naga.lemas,
      intro: [
        'Air danau bergolak! Sosok naga air bersisik emas muncul dari dasar gua.',
        'Janji manusia semudah riak air! Jangan mendekat, atau seluruh lembah kutenggelamkan!',
        'Jaka: "Samosir menitipkan tiga sisik emas ini! Ia merindukanmu, dan Pak Toba sangat menyesal."',
        'Jangan sebut nama itu! Biar air yang berbicara!',
      ],
      menang: [
        'Cukup... aku lelah menahan ombak selama ini.',
        'Sisik emas itu... Samosir masih menyimpannya?',
        'Jaka: "Ia tidak pernah marah padamu. Ia hanya ingin kau tahu ia selalu menunggu di tepi danau."',
        'Kalau begitu... amarahku selesai hari ini. Sampaikan pada Toba: jaga anak kami, jangan lagi mengingkari janji.',
        'Air gua perlahan tenang dan bening. Kembalilah kepada Pak Toba di Desa Tepi Danau!',
      ],
      saatMenang(s) { s.quest = 32; },
    },
  };
})();
