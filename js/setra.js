// Bab 6 — Setra Beringin: hutan beringin berkabut, 3 Bahan Penawar, Leak & Celuluk, dan gerbang Pura Kuno.
const Setra = (() => {
  const T = Peta.T, W = 46, H = 52, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  fill(path, 22, 10, 23, 51);
  fill(path, 8, 38, 38, 39);
  fill(path, 8, 22, 38, 23);
  fill(path, 8, 22, 9, 39);
  fill(path, 37, 22, 38, 39);
  fill(brick, 19, 10, 26, 15);

  for (let x = 0; x < W; x++) {
    const ry = 30 + Math.round(Math.sin(x / 6) * 1.1);
    fill(water, x, ry, x, ry + 1);
  }
  fill(bridge, 8, 29, 9, 32);
  fill(bridge, 22, 29, 23, 32);
  fill(bridge, 37, 29, 38, 32);

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (water[y][x] && !bridge[y][x]) solid[y][x] = 1;
    if (y < 6 || (y >= H - 2 && (x < 21 || x > 24)) || x < 2 || x >= W - 2) solid[y][x] = 1;
  }

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  put('candiBentarKiri', 322, 174, [28, 16]);
  put('candiBentarKanan', 414, 174, [28, 16]);
  put('meru', 368, 148, [40, 18]);

  for (const [x, y] of [[248, 344], [492, 344], [252, 622], [492, 622]]) put('beringin', x, y, [24, 12]);
  for (const [x, y] of [[316, 186], [420, 186], [336, 444], [400, 444], [160, 608], [588, 608]]) {
    put('obor', x, y, [6, 4]); lampu.push({ x, y: y - 16, r: 54 });
  }
  for (const [x, y] of [[176, 412], [568, 412], [176, 710], [568, 710], [292, 540], [452, 540]]) put('batu', x, y, [12, 6]);
  for (const [x, y] of [[284, 240], [454, 240], [284, 700], [454, 700]]) put('penjor', x, y, [8, 6]);

  const r = Sprites.rng(616);
  for (let x = 14; x < PX - 14; x += 26) {
    if (Math.abs(x - 368) < 62) continue;
    put('pohonC', x + r() * 6, 84 + r() * 8, null);
    put('pohonD', x + 10, 114 + r() * 8, null);
  }
  for (let y = 132; y < PY - 36; y += 28) {
    put('pohonC', 14 + r() * 8, y, null);
    put('pohonD', PX - 14 - r() * 8, y, null);
  }

  const spots = [
    { name: 'Gerbang Pura Kuno', x: 368, y: 176, range: 36, aksi(s, api) {
      if (s.quest < 37) return false;
      api.pindah('pura');
      return true;
    }, bicara: () => ({ lines: ['Kabut kutukan di gerbang pura masih terlalu pekat.', 'Kumpulkan 3 bahan penawar, nyalakan 3 lentera di Desa Girah, dan mintalah bantuan Barong dulu.'] }) },
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'penawar', id: 'penawar1', x: 142, y: 636 },
    { jenis: 'penawar', id: 'penawar2', x: 598, y: 616 },
    { jenis: 'penawar', id: 'penawar3', x: 146, y: 362 },
    { jenis: 'kamboja', id: 'kamboja2', x: 596, y: 362 },
    { jenis: 'peti', id: 'setraA', x: 544, y: 742, koin: 45 },
    { jenis: 'peti', id: 'setraB', x: 196, y: 274, barang: 'jamu', n: 1 },
    { jenis: 'pisang', id: 'setra1', x: 432, y: 688 },
  ]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'setra', nama: 'Setra Beringin', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu,
    malam: true, gelap: 'rgba(26,12,38,.48)', terang: 92,
    npcs: [], chickens: [], sparkles: Peta.kilau(petak, 80, r), desaAsal: 'girah',
    tenang: s => s.quest >= 38,
    enemies: [
      { type: 'celuluk', x: 268, y: 646 },
      { type: 'celuluk', x: 468, y: 626 },
      { type: 'leak', x: 152, y: 582 },
      { type: 'celuluk', x: 584, y: 562 },
      { type: 'leak', x: 368, y: 416 },
      { type: 'celuluk', x: 162, y: 392 },
      { type: 'leak', x: 576, y: 392 },
      { type: 'celuluk', x: 368, y: 298 },
    ],
    start: { x: 368, y: 792, dir: 'up' }, dari: { girah: { x: 368, y: 792, dir: 'up' }, pura: { x: 368, y: 204, dir: 'down' } },
    keluar: p => p.y > PY - 16 ? 'girah' : null,
    drawGround: () => Peta.ground(petak, 'hutan', R => {
      Peta.papan(R, 8, 29, 9, 32); Peta.papan(R, 22, 29, 23, 32); Peta.papan(R, 37, 29, 38, 32);
    }),
  };
})();
