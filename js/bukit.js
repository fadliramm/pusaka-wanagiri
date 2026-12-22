// Bab 7 — Bukit Merese: padang rumput sabana & tebing pantai subuh, 3 Tanda Damai, Bajang Laut & Lutung.
const Bukit = (() => {
  const T = Peta.T, W = 46, H = 52, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  fill(path, 22, 8, 23, 51);
  fill(path, 8, 39, 38, 40);
  fill(path, 8, 22, 38, 23);
  fill(path, 8, 22, 9, 40);
  fill(path, 37, 22, 38, 40);

  for (let x = 0; x < W; x++) {
    const ry = 31 + Math.round(Math.sin(x / 7));
    fill(water, x, ry, x, ry + 1);
  }
  fill(bridge, 8, 30, 9, 33);
  fill(bridge, 22, 30, 23, 33);
  fill(bridge, 37, 30, 38, 33);

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (water[y][x] && !bridge[y][x]) solid[y][x] = 1;
    if (y < 6 || (y >= H - 2 && (x < 21 || x > 24)) || x < 2 || x >= W - 2) solid[y][x] = 1;
  }

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  put('batuKarang', 316, 152, [26, 14]);
  put('batuKarang', 420, 152, [26, 14]);
  for (const [x, y] of [[248, 344], [492, 344], [252, 622], [492, 622], [176, 412], [568, 412]]) put('batuKarang', x, y, [22, 12]);
  for (const [x, y] of [[180, 690], [562, 690], [284, 240], [454, 240], [292, 540], [452, 540]]) put('kelapa', x, y, [10, 6]);
  for (const [x, y] of [[336, 174], [400, 174], [336, 444], [400, 444]]) put('obor', x, y, [6, 4]);

  const r = Sprites.rng(717);
  for (let x = 14; x < PX - 14; x += 26) {
    if (Math.abs(x - 368) < 52) continue;
    put('batuKarang', x + r() * 6, 86 + r() * 8, null);
  }
  for (let y = 128; y < PY - 36; y += 30) {
    put('kelapa', 16 + r() * 6, y, null);
    put('kelapa', PX - 16 - r() * 6, y, null);
  }

  const spots = [
    { name: 'Jalan Turun Pantai Seger', x: 368, y: 152, range: 36, aksi(s, api) {
      if (s.quest < 43) return false;
      api.pindah('seger');
      return true;
    }, bicara: () => ({ lines: ['Ombak Pantai Seger di bawah tebing masih terlalu tinggi.', 'Kumpulkan 3 Tanda Damai di Bukit Merese lalu bicara dengan Putri Mandalika di Desa Sade dulu.'] }) },
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'tandaDamai', id: 'damai1', x: 142, y: 636 },
    { jenis: 'tandaDamai', id: 'damai2', x: 598, y: 616 },
    { jenis: 'tandaDamai', id: 'damai3', x: 146, y: 362 },
    { jenis: 'songket', id: 'songket2', x: 596, y: 362 },
    { jenis: 'peti', id: 'bukitA', x: 544, y: 742, koin: 50 },
    { jenis: 'peti', id: 'bukitB', x: 196, y: 274, barang: 'jamu', n: 1 },
    { jenis: 'pisang', id: 'bukit1', x: 432, y: 688 },
  ]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'bukit', nama: 'Bukit Merese', T, W, H, PX, PY, solid, walls, objects, spots, harta,
    npcs: [], chickens: [], sparkles: Peta.kilau(petak, 90, r), desaAsal: 'sade',
    tenang: s => s.quest >= 44,
    enemies: [
      { type: 'bajangLaut', x: 268, y: 646 },
      { type: 'bajangLaut', x: 468, y: 626 },
      { type: 'lutung', x: 152, y: 582 },
      { type: 'bajangLaut', x: 584, y: 562 },
      { type: 'bajangLaut', x: 368, y: 416 },
      { type: 'lutung', x: 162, y: 392 },
      { type: 'bajangLaut', x: 576, y: 392 },
      { type: 'bajangLaut', x: 368, y: 298 },
    ],
    start: { x: 368, y: 792, dir: 'up' }, dari: { sade: { x: 368, y: 792, dir: 'up' }, seger: { x: 368, y: 184, dir: 'down' } },
    keluar: p => p.y > PY - 16 ? 'sade' : null,
    drawGround: () => Peta.ground(petak, 'gunung', R => {
      Peta.papan(R, 8, 30, 9, 33); Peta.papan(R, 22, 30, 23, 33); Peta.papan(R, 37, 30, 38, 33);
    }),
  };
})();
