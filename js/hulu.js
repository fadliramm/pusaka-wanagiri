// Bab 5 — Hulu Pinus & Sungai: hutan pinus berkabut dengan aliran sungai jernih dan 3 Sisik Emas.
const Hulu = (() => {
  const T = Peta.T, W = 46, H = 52, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  // Jalan utama utara-selatan & cabang pulau sungai
  fill(path, 22, 7, 23, 51);
  fill(path, 8, 36, 38, 37);
  fill(path, 8, 22, 9, 37);
  fill(path, 37, 20, 38, 37);
  fill(path, 9, 22, 38, 23);
  fill(path, 16, 11, 30, 12);

  // Dua sungai yang melintang menuju Danau Toba
  for (let x = 0; x < W; x++) {
    const y1 = 31 + Math.round(Math.sin(x / 6));
    const y2 = 16 + Math.round(Math.cos(x / 7));
    fill(water, x, y1, x, y1 + 2);
    fill(water, x, y2, x, y2 + 2);
  }
  // Jembatan kayu menyeberangi sungai
  const JEMBATAN = [[8, 30, 9, 34], [22, 30, 23, 34], [37, 30, 38, 34], [22, 15, 23, 19], [37, 15, 38, 19]];
  for (const j of JEMBATAN) fill(bridge, ...j);

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (water[y][x] && !bridge[y][x]) solid[y][x] = 1;
    if (y < 4 || x < 2 || x >= W - 2) solid[y][x] = 1;
    if (y >= H - 2 && (x < 21 || x > 24)) solid[y][x] = 1;
  }

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  put('guaDanau', 368, 118, [132, 32]);
  for (const [x, y] of [[296, 134], [440, 134], [326, 560], [410, 560], [182, 340], [560, 340]]) put('obor', x, y, [6, 4]);
  for (const [x, y] of [[156, 700], [568, 690], [190, 420], [516, 420], [280, 210], [460, 210]]) put('batu', x, y, [12, 6]);
  for (const [x, y] of [[116, 650], [276, 660], [472, 660], [634, 650], [190, 610], [540, 610], [150, 440], [280, 450], [460, 450], [620, 440], [140, 230], [270, 230], [470, 230], [624, 230], [210, 146], [520, 146]]) put('pinusToba', x, y, [10, 6]);

  const r = Sprites.rng(512);
  for (let x = 10; x < PX; x += 22) {
    if (Math.abs(x - 368) < 82) continue;
    put('pinusToba', x + r() * 6, 58 + r() * 6, null);
  }
  for (let y = 96; y < PY - 16; y += 26) {
    put('pinusToba', 12 + r() * 8, y, null);
    put('pinusToba', PX - 12 - r() * 8, y, null);
  }

  const spots = [
    { name: 'Gua Dasar Danau', x: 368, y: 120, range: 30, aksi(s, api) {
      if (s.quest < 31) return false;
      api.pindah('dasar'); return true;
    }, bicara: s => ({ lines: s.sisik >= 3
      ? ['Tirai air di mulut gua mulai menipis. Tunjukkan dulu ketiga sisik emas itu kepada Samosir di desa!']
      : ['Tirai air deras menutup mulut gua di bawah danau. Jaka membutuhkan tiga sisik emas kenangan untuk menenangkannya.'] }) },
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'sisik', id: 'sisik1', x: 112, y: 404 },
    { jenis: 'sisik', id: 'sisik2', x: 626, y: 394 },
    { jenis: 'sisik', id: 'sisik3', x: 262, y: 192 },
    { jenis: 'benang', id: 'benang2', x: 616, y: 196 },
    { jenis: 'peti', id: 'huluA', x: 120, y: 720, koin: 40 },
    { jenis: 'peti', id: 'huluB', x: 604, y: 696, barang: 'jamu', n: 2 },
    { jenis: 'pisang', id: 'hulu1', x: 294, y: 740 },
  ]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'hulu', nama: 'Hulu Pinus', T, W, H, PX, PY, solid, walls, objects, spots, harta,
    npcs: [], chickens: [], sparkles: Peta.kilau(petak, 120, r), desaAsal: 'toba', tenang: s => s.quest >= 32,
    enemies: [
      { type: 'silumanIkan', x: 270, y: 690 }, { type: 'silumanIkan', x: 460, y: 680 },
      { type: 'lutung', x: 180, y: 600 }, { type: 'silumanIkan', x: 560, y: 590 },
      { type: 'silumanIkan', x: 160, y: 410 }, { type: 'lutung', x: 320, y: 420 }, { type: 'silumanIkan', x: 520, y: 410 },
      { type: 'silumanIkan', x: 290, y: 210 }, { type: 'lutung', x: 480, y: 210 }, { type: 'silumanIkan', x: 580, y: 210 },
    ],
    start: { x: 368, y: 804, dir: 'up' }, dari: { dasar: { x: 368, y: 142, dir: 'down' } },
    keluar: p => p.y > PY - 8 ? 'toba' : null,
    drawGround: () => Peta.ground(petak, 'gunung', R => { for (const j of JEMBATAN) Peta.papan(R, ...j); }),
  };
})();
