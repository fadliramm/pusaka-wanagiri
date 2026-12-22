// Bab 8 — Jalan Langit: tangga batu melayang di atas awan menuju Mulut Batara Kala, diterangi cincin gerhana.
const JalanLangit = (() => {
  const T = Peta.T, W = 44, H = 54, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const lantai = grid(), solid = grid();

  // Jalur tangga batu & pelataran awan dari selatan ke utara
  fill(lantai, 18, 46, 25, 52); // pelataran awal
  fill(lantai, 20, 38, 23, 46); // tangga 1
  fill(lantai, 10, 31, 33, 37); // pelataran awan bawah
  fill(lantai, 20, 23, 23, 31); // tangga 2
  fill(lantai, 11, 15, 32, 22); // pelataran awan atas
  fill(lantai, 20, 6, 23, 15);  // tangga menuju Gerbang Kala
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!lantai[y][x]) solid[y][x] = 1;

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  put('gerbangKala', 352, 128, [64, 18]);
  for (const y of [680, 444, 210]) put('tanggaBatu', 352, y, null);
  for (const [x, y] of [[284, 780], [420, 780], [206, 560], [498, 560], [220, 318], [484, 318], [308, 146], [396, 146]]) {
    put('oborCandi', x, y, [8, 4]); lampu.push({ x, y: y - 22, r: 62 });
  }
  for (const [x, y] of [[116, 700], [588, 700], [92, 468], [612, 468], [104, 224], [600, 224], [244, 120], [460, 120]]) {
    put('awan', x, y, null);
  }

  const spots = [
    { name: 'Gerbang Mulut Kala', x: 352, y: 146, range: 36, aksi(s, api) {
      if (s.quest === 47) s.quest = 48;
      api.pindah('mulutkala');
      return true;
    }, bicara: () => ({ lines: ['Gerbang batu menuju Mulut Batara Kala.'] }) },
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'peti', id: 'langitA', x: 184, y: 544, koin: 60 },
    { jenis: 'peti', id: 'langitB', x: 500, y: 292, barang: 'jamu', n: 2 },
    { jenis: 'pisang', id: 'langit1', x: 496, y: 544 },
  ]);

  function drawGround() {
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d'), r = Sprites.rng(818);
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const di = (x, y) => y >= 0 && y < H && x >= 0 && x < W && lantai[y][x];
    R(0, 0, PX, PY, '#0c1026');
    // Bintang langit malam gerhana
    for (let i = 0; i < 160; i++) R(r() * PX | 0, r() * PY | 0, 2, 2, i % 5 === 0 ? '#ffd766' : '#8fa0d4');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!di(x, y)) continue;
      const X = x * T, Y = y * T, k = r();
      R(X, Y, 16, 16, k < 0.35 ? '#5e647d' : k < 0.72 ? '#6d738f' : '#7b829e');
      R(X, Y + 15, 16, 1, '#3c4054'); R(X + 15, Y, 1, 16, '#3c4054');
      if (!di(x - 1, y) || !di(x + 1, y)) R(X + (di(x - 1, y) ? 14 : 0), Y, 2, 16, '#e3b34f');
    }
    return c;
  }

  return {
    id: 'jalanlangit', nama: 'Jalan Langit', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu,
    malam: true, gelap: 'rgba(8,8,26,.46)', terang: 98, desaAsal: 'gerhana', drawGround,
    tenang: s => s.quest >= 50,
    npcs: [], chickens: [], sparkles: [],
    enemies: [
      { type: 'bayangKala', x: 248, y: 548 },
      { type: 'bayangKala', x: 456, y: 548 },
      { type: 'banaspati', x: 352, y: 492 },
      { type: 'bayangKala', x: 248, y: 304 },
      { type: 'bayangKala', x: 456, y: 304 },
      { type: 'banaspati', x: 352, y: 268 },
    ],
    start: { x: 352, y: 808, dir: 'up' }, dari: { gerhana: { x: 352, y: 808, dir: 'up' }, mulutkala: { x: 352, y: 176, dir: 'down' } },
    keluar: p => p.y > 52 * T - 4 ? 'gerhana' : null,
  };
})();
