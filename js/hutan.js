// Peta Hutan Wanagiri: jalan setapak dari gapura sampai pelataran candi.
const Hutan = (() => {
  const T = Peta.T, W = 46, H = 48, PX = W * T, PY = H * T;
  const g = () => Peta.grid(W, H), fill = Peta.fill;
  const path = g(), water = g(), brick = g(), sawah = g(), bridge = g(), solid = g();

  fill(path, 22, 36, 23, 47);                             // dari gapura
  fill(path, 18, 32, 27, 37);                             // tanah lapang pertama
  fill(path, 8, 34, 18, 35); fill(path, 8, 24, 9, 34);    // cabang barat
  fill(path, 4, 20, 12, 25);                              // sarang tuyul
  fill(path, 12, 21, 23, 22);
  fill(path, 27, 33, 36, 34); fill(path, 35, 22, 36, 33); // cabang timur
  fill(path, 31, 18, 40, 24);                             // tempat leak
  fill(path, 22, 21, 31, 22);
  fill(path, 22, 11, 23, 22);                             // ke candi
  fill(brick, 16, 4, 29, 11);
  for (let x = 0; x < W; x++) { const y = 15 + Math.round(Math.sin(x / 6)); fill(water, x, y, x, y + 1); }
  fill(bridge, 22, 13, 23, 18);

  // Yang bisa dilewati: jalan, pelataran, dan satu petak rumput di sekitarnya.
  const lantai = (x, y) => y >= 0 && y < H && x >= 0 && x < W && (path[y][x] || brick[y][x]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let open = false;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (lantai(x + i, y + j)) open = true;
    if (!open || x === 0 || x === W - 1 || y === 0 || (water[y][x] && !bridge[y][x])) solid[y][x] = 1;
  }

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  put('candi', 368, 124, [116, 40]);
  put('arca', 300, 128, [18, 10]); put('arca', 436, 128, [18, 10]);
  for (const [x, y] of [[270, 186], [466, 186], [270, 90], [466, 90], [340, 598], [396, 598]]) put('obor', x, y, [6, 4]);
  for (const [x, y] of [[70, 338], [200, 412], [506, 398], [650, 300]]) put('batu', x, y, [12, 6]);

  // Isi hutan dengan pohon, tanpa menutupi jalan.
  const r = Sprites.rng(314);
  const menutupi = (x, y) => {
    for (let yy = y - 40; yy <= y; yy += 8) for (let xx = x - 15; xx <= x + 15; xx += 10)
      if (lantai(Math.floor(xx / T), Math.floor(yy / T))) return true;
    return false;
  };
  for (let row = 0, y = 14; y < PY + 40; y += 17, row++) for (let x = (row % 2) * 12; x < PX + 12; x += 25) {
    const px = x + r() * 8 - 4, py = y + r() * 6 - 3;
    const tx = Math.max(0, Math.min(W - 1, Math.floor(px / T))), ty = Math.max(0, Math.min(H - 1, Math.floor((py - 2) / T)));
    if (!solid[ty][tx] || water[ty][tx]) continue;
    if (!menutupi(px, py)) put(r() < 0.6 ? 'pohonC' : 'pohonD', px, py);
    else put(r() < 0.8 ? 'semakHutan' : 'batu', px, py);
  }

  const S = { W, H, path, water, brick, sawah, bridge };
  const drawGround = () => Peta.ground(S, 'hutan', R => {
    // Jembatan kayu
    const x = 22 * T, y = 13 * T, h = 6 * T;
    R(x - 2, y - 2, 36, h + 4, '#3b271d');
    for (let j = 0; j < h; j += 5) { R(x, y + j, 32, 4, '#85603f'); R(x, y + j, 32, 1, '#a17a53'); }
    for (const px of [x - 3, x + 32]) { R(px, y - 4, 3, h + 8, '#6a4630'); R(px, y - 4, 1, h + 8, '#a17a53'); }
  });

  // Musuh. sekali: tidak muncul lagi setelah dikalahkan.
  const enemies = [
    { type: 'tuyul', x: 368, y: 530 },
    { type: 'tuyul', x: 100, y: 350 }, { type: 'tuyul', x: 150, y: 392 }, { type: 'tuyul', x: 180, y: 345 },
    { type: 'tuyul', x: 576, y: 440 },
    { type: 'leak', x: 600, y: 330 }, { type: 'tuyul', x: 540, y: 370 },
    { type: 'leak', x: 300, y: 165, sekali: true }, { type: 'leak', x: 436, y: 165, sekali: true },
  ];

  const spots = [
    { name: 'Pintu Candi', x: 368, y: 126, range: 26, aksi(s, api) {
      if (s.quest < 6) return false;
      api.pindah('candi'); return true;
    }, bicara(s) {
      if (!s.candiAman) return { lines: ['Pintu batu ini terasa panas. Selama leak masih berkeliaran di pelataran, pintunya tak bisa didekati dengan tenang.'] };
      return {
        lines: ['Pintu batu tertutup rapat. Ada ukiran kuno di permukaannya.',
          '"Yang lapar di dalam hanya takluk pada tiga bekal si gadis emas."',
          'Tiga bekal? Mbok Randa pernah bercerita soal itu!'],
        after() { if (s.quest === 4) s.quest = 5; },
      };
    } },
    { name: 'Arca Penjaga', x: 300, y: 130, range: 18, bicara: () => ({ lines: ['Arca raksasa bersenjata gada. Matanya seolah mengikuti gerak Jaka.'] }) },
    { name: 'Arca Penjaga', x: 436, y: 130, range: 18, bicara: () => ({ lines: ['Lumut menutupi arca ini, tetapi gadanya tetap bersih. Aneh sekali.'] }) },
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'pisang', id: 'hutan1', x: 312, y: 510 }, { jenis: 'pisang', id: 'hutan2', x: 120, y: 320 }, { jenis: 'pisang', id: 'hutan3', x: 610, y: 288 },
    { jenis: 'peti', id: 'hutanA', x: 76, y: 414, koin: 15 }, { jenis: 'peti', id: 'hutanB', x: 640, y: 390, barang: 'nasi', n: 2 },
  ]);

  return {
    harta, malam: true, desaAsal: 'desa', tenang: s => s.quest >= 7,
    id: 'hutan', nama: 'Hutan Wanagiri', T, W, H, PX, PY, solid, walls, objects, spots, enemies, drawGround,
    npcs: [], chickens: [], sparkles: Peta.kilau(S, 70, r), kantong: { x: 88, y: 372 },
    start: { x: 368, y: 742, dir: 'up' }, dari: { candi: { x: 368, y: 142, dir: 'down' } },
    keluar: p => p.y > PY - 8 ? 'desa' : null,
  };
})();
