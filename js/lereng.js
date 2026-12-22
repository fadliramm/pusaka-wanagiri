// Lereng gunung: dataran tinggi yang dipisahkan jurang, dan punggung bukit yang berangin kencang.
const Lereng = (() => {
  const T = Peta.T, W = 46, H = 60, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), jurang = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid(), darat = grid();
  const DATARAN = [[14, 48, 31, 59], [6, 34, 20, 44], [25, 34, 39, 44], [18, 12, 27, 30], [3, 14, 12, 27], [32, 16, 42, 28], [13, 3, 32, 9]];
  const PAPAN = [[16, 45, 17, 47], [28, 45, 29, 47], [21, 38, 24, 39], [8, 28, 9, 33], [35, 29, 36, 33], [25, 31, 26, 33], [22, 10, 23, 11]];
  for (const p of DATARAN) fill(darat, ...p);
  for (const p of PAPAN) fill(bridge, ...p);
  fill(path, 22, 52, 23, 59); fill(path, 16, 52, 29, 53); fill(path, 16, 48, 17, 53); fill(path, 28, 48, 29, 53);
  fill(path, 16, 38, 17, 44); fill(path, 8, 38, 20, 39); fill(path, 8, 34, 9, 39); fill(path, 28, 38, 29, 44); fill(path, 25, 38, 36, 39); fill(path, 35, 34, 36, 39); fill(path, 25, 34, 26, 39);
  fill(path, 25, 28, 26, 30); fill(path, 22, 12, 23, 27); fill(path, 22, 27, 26, 28); fill(path, 22, 6, 23, 9);
  fill(path, 8, 19, 9, 27); fill(path, 35, 22, 36, 28);
  const lantai = (x, y) => x >= 0 && y >= 0 && x < W && y < H && (darat[y][x] || bridge[y][x]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!darat[y][x]) jurang[y][x] = 1; if (!lantai(x, y)) solid[y][x] = 1; }

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  put('guaKawah', 368, 118, [138, 34]);
  const patungTumang = put('tumang', 128, 292, [22, 8]);
  const TEGAK = [[404, 446], [336, 364], [398, 286], [342, 226]];
  for (const [x, y] of TEGAK) put('menhir', x, y, [22, 10]);
  for (const [x, y] of [[250, 800], [480, 850], [240, 900], [470, 930], [130, 600], [300, 670], [120, 680], [440, 690], [610, 580], [440, 570], [70, 260], [180, 260], [70, 420], [186, 420], [540, 290], [660, 300], [530, 420], [664, 440], [230, 140], [500, 140]]) put('pinus', x, y, [10, 6]);
  for (const [x, y] of [[270, 860], [420, 790], [220, 580], [560, 690], [600, 380], [100, 350], [470, 150], [300, 470]]) put('batu', x, y, [12, 6]);
  for (const [x, y] of [[330, 780], [410, 860], [296, 134], [440, 134]]) put('obor', x, y, [6, 4]);

  // Awan tipis di dalam jurang
  const r = Sprites.rng(91);
  for (let y = 40; y < PY; y += 44) for (let x = 20; x < PX; x += 56) {
    const px = x + r() * 24, py = y + r() * 20;
    let aman = true;
    for (let yy = py - 60; yy <= py + 6; yy += 8) for (let xx = px - 28; xx <= px + 28; xx += 8) if (lantai(Math.floor(xx / T), Math.floor(yy / T))) aman = false;
    if (aman) put('kabut', px, py, null);
  }

  // ---------- ANGIN ----------
  const TIUP = { x0: 288, x1: 448, y0: 192, y1: 490 };
  let siklus = 0, jerat = 0;                              // siklus: 0-1.7 tenang, sampai 2.4 tanda, sampai 4.1 bertiup
  const TENANG = 1.7, TANDA = 2.4, HABIS = 4.1;
  const terlindung = p => TEGAK.some(([x, y]) => Math.abs(p.x - x) < 17 && p.y > y && p.y - y < 32);

  const spots = [
    { name: 'Mulut Kawah', x: 368, y: 120, range: 30, aksi(s, api) { if (s.quest < 19) return false; api.pindah('kawah'); return true; },
      bicara: () => ({ lines: ['Hawa panas menyembur dari mulut gua. Jaka tak sanggup masuk tanpa pelindung.', 'Batu raksasa di atasnya mirip sekali dengan perahu terbalik.'] }) },
    { name: 'Patung Tumang', x: 128, y: 294, range: 28, bicara(s) {
      if (s.quest === 17) return {
        lines: ['Patung anjing dari batu, dengan kalung merah yang tak pernah pudar. Di antara kakinya ada sebuah torak kayu.', 'Jaka: "Tumang, Dayang Sumbi menunggu ini. Boleh kubawa pulang?"', 'Angin berembus pelan. Entah bagaimana, ekor batunya seperti bergerak.', 'Jaka menerima Torak Dayang Sumbi!'],
        after() { s.quest = 18; s.torak = true; },
      };
      return { lines: [s.quest < 17 ? 'Patung anjing dari batu. Ia seperti sedang menjaga sesuatu untuk pemiliknya.' : 'Tumang masih duduk tegak. Kini wajahnya terlihat lebih tenang.'] };
    } },
    { name: 'Papan Peringatan', x: 404, y: 448, range: 24, bicara: () => ({ lines: ['Terukir di batu: "Angin datang dari utara. Batu ini perisaimu. Tunggu, lalu lari."'] }) },
  ];
  const harta = Peta.harta(put, spots, [
    { jenis: 'edelweis', id: 'edelweis1', x: 630, y: 280 }, { jenis: 'edelweis', id: 'edelweis2', x: 600, y: 680 }, { jenis: 'edelweis', id: 'edelweis3', x: 240, y: 116 },
    { jenis: 'peti', id: 'lerengA', x: 570, y: 430, koin: 35 }, { jenis: 'peti', id: 'lerengB', x: 180, y: 690, barang: 'wedang', n: 2 },
    { jenis: 'pisang', id: 'lereng1', x: 300, y: 830 },
  ]);

  const petak = { W, H, path, water: jurang, brick, sawah, bridge };
  return {
    id: 'lereng', nama: 'Lereng Gunung', T, W, H, PX, PY, solid, walls, objects, spots, harta,
    npcs: [], chickens: [], sparkles: [], desaAsal: 'argasari', tenang: s => s.quest >= 20, TIUP, TEGAK,
    enemies: [
      { type: 'lutung', x: 300, y: 850 }, { type: 'lutung', x: 440, y: 830 },
      { type: 'banaspati', x: 160, y: 640 }, { type: 'lutung', x: 260, y: 620 }, { type: 'lutung', x: 540, y: 640 }, { type: 'banaspati', x: 590, y: 600 },
      { type: 'lutung', x: 90, y: 330 }, { type: 'banaspati', x: 160, y: 340 }, { type: 'banaspati', x: 560, y: 340 }, { type: 'lutung', x: 640, y: 380 }, { type: 'lutung', x: 610, y: 400 },
      { type: 'banaspati', x: 460, y: 116 },
    ],
    start: { x: 368, y: 930, dir: 'up' }, dari: { kawah: { x: 368, y: 138, dir: 'down' } },
    keluar: p => p.y > PY - 8 ? 'argasari' : null,
    saatMasuk() { siklus = 0; jerat = 0; },
    update(dt, api) {
      const lama = siklus; siklus = (siklus + dt) % HABIS;
      const p = api.player, di = p.x > TIUP.x0 && p.x < TIUP.x1 && p.y > TIUP.y0 && p.y < TIUP.y1;
      if (!di || !api.main()) return;
      if (lama < TENANG && siklus >= TENANG) { api.nada(180, 420, 0.7, 'sine', 0.05); if (jerat++ < 2) api.pesan('Debu mulai beterbangan... berlindung di selatan batu tegak!', 2.5); }
      if (lama < TANDA && siklus >= TANDA) { api.nada(420, 160, 1.4, 'sawtooth', 0.025); }
      if (siklus >= TANDA && !terlindung(p)) api.geser(0, 250 * dt);
    },
    gambarAtas(g, time) {
      if (siklus < TENANG) return;
      const kuat = siklus >= TANDA, n = kuat ? 46 : 12;
      for (let i = 0; i < n; i++) {
        const x = TIUP.x0 + (i * 67) % (TIUP.x1 - TIUP.x0), h = TIUP.y1 - TIUP.y0, y = TIUP.y0 + (i * 113 + time * (kuat ? 340 : 90)) % h;
        g.fillStyle = kuat ? 'rgba(248,250,246,.7)' : 'rgba(225,210,180,.7)';
        g.fillRect(Math.round(x + Math.sin(time * 3 + i) * 3), Math.round(y), kuat ? 1 : 2, kuat ? 14 : 2);
      }
    },
    drawGround: () => Peta.ground(petak, 'gunung', R => {
      // Dinding tebing di sisi selatan tiap dataran
      const q = Sprites.rng(3);
      for (let y = 0; y < H - 1; y++) for (let x = 0; x < W; x++) if (darat[y][x] && !darat[y + 1][x]) {
        const X = x * T, Y = (y + 1) * T - 1;
        for (let j = 0; j < 22; j++) R(X, Y + j, 16, 1, j < 2 ? '#a3947f' : j % 6 === 5 ? '#4a4348' : j > 16 ? '#524b52' : '#70645f');
        for (let k = 0; k < 4; k++) R(X + q() * 15, Y + 3 + q() * 15, 1 + q() * 3, 3, q() < 0.5 ? '#877a70' : '#574f53');
      }
      for (const p of PAPAN) Peta.papan(R, ...p);
    }),
  };
})();
