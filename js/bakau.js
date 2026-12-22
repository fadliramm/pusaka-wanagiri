// Hutan bakau berkabut: pulau-pulau lumpur yang dihubungkan jembatan papan.
const Bakau = (() => {
  const T = Peta.T, W = 50, H = 40, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();
  const PULAU = [[0, 19, 9, 22], [15, 16, 22, 25], [14, 4, 24, 9], [13, 31, 25, 37], [29, 15, 37, 26], [29, 32, 39, 37], [29, 4, 38, 9], [42, 12, 48, 29]];
  const PAPAN = [[9, 20, 15, 21], [18, 9, 19, 16], [18, 25, 19, 31], [22, 20, 29, 21], [33, 26, 34, 32], [33, 9, 34, 15], [37, 20, 42, 21]];
  const darat = grid();
  for (const p of PULAU) fill(darat, ...p);
  for (const p of PAPAN) fill(bridge, ...p);
  fill(path, 0, 20, 8, 21); fill(path, 16, 20, 21, 21); fill(path, 30, 20, 36, 21); fill(path, 43, 20, 47, 21); fill(path, 45, 18, 45, 21);
  const lantai = (x, y) => x >= 0 && y >= 0 && x < W && y < H && (darat[y][x] || bridge[y][x]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!darat[y][x]) water[y][x] = 1; if (!lantai(x, y)) solid[y][x] = 1; }

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  put('kapal', 728, 292, [116, 34]);
  for (const [x, y] of [[136, 316], [248, 316], [282, 262], [282, 404], [376, 316], [458, 316], [522, 420], [522, 250], [600, 316], [686, 316], [690, 420]]) { put('obor', x, y, [6, 4]); lampu.push({ x, y: y - 20, r: 44 }); }
  for (const [x, y] of [[262, 290], [350, 396], [480, 270], [580, 412], [230, 80], [380, 150], [230, 590], [600, 590], [480, 80], [760, 440], [60, 318]]) put('bakau', x, y, [16, 6]);
  for (const [x, y] of [[340, 280], [500, 400], [700, 380], [390, 520], [470, 540]]) put('batu', x, y, [12, 6]);

  const r = Sprites.rng(55);
  for (let y = 30, row = 0; y < PY + 30; y += 26, row++) for (let x = (row % 2) * 20; x < PX + 20; x += 38) {
    const px = x + r() * 16 - 8, py = y + r() * 12 - 6;
    let aman = true;
    for (let yy = py - 46; yy <= py + 4; yy += 8) for (let xx = px - 20; xx <= px + 20; xx += 10) if (lantai(Math.floor(xx / T), Math.floor(yy / T))) aman = false;
    if (aman && r() < 0.8) put('bakau', px, py, null);
  }

  const spots = [
    { name: 'Kapal Batu', x: 728, y: 294, range: 28, aksi(s, api) { api.pindah('kapal'); return true; } },
  ];
  const harta = Peta.harta(put, spots, [
    { jenis: 'mutiara', id: 'mutiara1', x: 312, y: 88 }, { jenis: 'mutiara', id: 'mutiara2', x: 236, y: 560 }, { jenis: 'mutiara', id: 'mutiara3', x: 610, y: 550 },
    { jenis: 'peti', id: 'bakauA', x: 372, y: 580, koin: 25 }, { jenis: 'peti', id: 'bakauB', x: 580, y: 88, barang: 'ikan', n: 3 },
    { jenis: 'pisang', id: 'bakau1', x: 590, y: 290 },
  ]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'bakau', nama: 'Hutan Bakau', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu, malam: true, gelap: 'rgba(24,38,52,.6)', terang: 96,
    npcs: [], chickens: [], sparkles: Peta.kilau(petak, 160, r), desaAsal: 'karang', tenang: s => s.quest >= 13,
    enemies: [
      { type: 'kepiting', x: 320, y: 340 }, { type: 'kepiting', x: 290, y: 372 }, { type: 'kepiting', x: 270, y: 120 }, { type: 'kepiting', x: 340, y: 130 },
      { type: 'awak', x: 520, y: 300 }, { type: 'kepiting', x: 560, y: 370 }, { type: 'awak', x: 300, y: 550 }, { type: 'kepiting', x: 340, y: 570 },
      { type: 'awak', x: 540, y: 560 }, { type: 'awak', x: 580, y: 570 }, { type: 'kepiting', x: 540, y: 120 }, { type: 'awak', x: 710, y: 400 }, { type: 'awak', x: 750, y: 360 },
    ],
    start: { x: 24, y: 342, dir: 'right' }, dari: { kapal: { x: 728, y: 310, dir: 'down' } },
    keluar: p => p.x < 8 ? 'karang' : null,
    drawGround: () => Peta.ground(petak, 'bakau', R => { for (const p of PAPAN) Peta.papan(R, ...p); }),
  };
})();
