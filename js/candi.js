// Bagian dalam candi: teka-teki arca, teka-teki obor, dan ruang Buto Ijo.
const Candi = (() => {
  const T = Peta.T, W = 44, H = 62, PX = W * T, PY = H * T, CX = 352;
  const lantai = Peta.grid(W, H), solid = Peta.grid(W, H), fill = Peta.fill;
  fill(lantai, 12, 4, 31, 19);   // ruang Buto Ijo
  fill(lantai, 21, 20, 22, 23);
  fill(lantai, 14, 24, 29, 35);  // ruang obor
  fill(lantai, 21, 36, 22, 39);
  fill(lantai, 13, 40, 30, 53);  // ruang arca
  fill(lantai, 21, 54, 22, 57);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) solid[y][x] = lantai[y][x] ? 0 : 1;

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  const lampu = [];
  const oborTetap = (x, y) => { put('obor', x, y, [6, 4]); lampu.push({ x, y: y - 20, r: 52 }); };
  for (const [x, y] of [[222, 664], [482, 664], [222, 852], [482, 852], [326, 892], [378, 892], [206, 84], [498, 84], [206, 310], [498, 310]]) oborTetap(x, y);
  const pilar = (tx, ty) => { put('pilar', tx * T + 8, ty * T + 16, [16, 14]); };
  pilar(16, 47); pilar(27, 46);
  for (const [x, y] of [[15, 7], [28, 7], [15, 16], [28, 16]]) pilar(x, y);
  put('altar', CX, 96, [26, 12]);
  put('prasasti', CX, 492, [20, 8]);
  put('pancuran', 250, 424, [24, 10]);
  put('genta', 252, 672, [14, 6]);

  // ---------- PINTU BATU ----------
  function pintu(y) {
    const o = put('pintuBatu', CX, y, [32, 14]);
    return {
      o, terbuka: false,
      atur(buka) {
        if (buka === this.terbuka) return;
        this.terbuka = buka;
        if (buka) { objects.splice(objects.indexOf(o), 1); walls.splice(walls.indexOf(o.wall), 1); }
        else { objects.push(o); walls.push(o.wall); }
      },
    };
  }
  const pintuObor = pintu(38 * T), pintuBos = pintu(22 * T);

  // ---------- TEKA-TEKI ARCA ----------
  const ALAS = [[16, 44], [27, 44]];
  const arca = [[19, 48], [24, 47]].map(([tx, ty]) => {
    const o = put('arcaDorong', tx * T + 8, ty * T + 16, [16, 16]);
    return { o, tx, ty, ax: tx, ay: ty, px: tx * T, py: ty * T, kunci: false };
  });
  function letak(a) { a.o.wall.x = a.tx * T; a.o.wall.y = a.ty * T; }
  function pasang(a) { a.o.x = Math.round(a.px + 8 - a.o.img.width / 2); a.o.base = a.py + 16; a.o.y = Math.round(a.py + 16 - a.o.img.height); }
  function ulangArca() { for (const a of arca) if (!a.kunci) { a.tx = a.ax; a.ty = a.ay; a.px = a.tx * T; a.py = a.ty * T; letak(a); pasang(a); } }

  function dorong(player, dir, api) {
    const [dx, dy] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir];
    const x = player.x + dx * 9, y = player.y - 3 + dy * 7;
    const a = arca.find(a => !a.kunci && x > a.tx * T && x < a.tx * T + 16 && y > a.ty * T && y < a.ty * T + 16);
    if (!a || a.px !== a.tx * T || a.py !== a.ty * T) return false;
    const nx = a.tx + dx, ny = a.ty + dy;
    if (!lantai[ny][nx] || ny > 53 || ny < 40) return false;
    if (walls.some(w => w !== a.o.wall && nx * T + 15 > w.x && nx * T + 1 < w.x + w.w && ny * T + 15 > w.y && ny * T + 1 < w.y + w.h)) return false;
    a.tx = nx; a.ty = ny; letak(a); api.bunyi('geser');
    if (ALAS.some(([px, py]) => px === nx && py === ny)) {
      a.kunci = true; api.bunyi('penting');
      if (arca.every(a => a.kunci)) { api.S.arca = true; pintuObor.atur(true); api.guncang(0.4); api.pesan('Pintu batu di utara bergeser terbuka!'); api.simpan(); }
      else api.pesan('Arca itu terkunci di alasnya. Tinggal satu lagi.');
    }
    return true;
  }

  // ---------- TEKA-TEKI OBOR ----------
  const urutan = [];
  const obor = [['timur', 448, 492], ['selatan', CX, 548], ['barat', 256, 492], ['utara', CX, 432]].map(([arah, x, y]) => {
    const o = put('oborCandi', x, y, [8, 5]);
    o.nyala = false;
    const l = { x, y: y - 20, r: 0 }; lampu.push(l);
    return { arah, o, l, x, y };
  });
  const setObor = (b, on) => { b.o.nyala = on; b.l.r = on ? 62 : 0; };
  function nyalakan(b, api) {
    if (b.o.nyala) return;
    setObor(b, true); urutan.push(b.arah); api.bunyi('api');
    if (obor[urutan.length - 1].arah !== b.arah) {
      api.pesan('Angin dingin berembus. Semua obor padam...');
      urutan.length = 0; for (const o of obor) setObor(o, false);
      return;
    }
    if (urutan.length < 4) { api.pesan(`Obor ${b.arah} menyala.`); return; }
    api.S.obor = true; pintuBos.atur(true); api.bunyi('penting'); api.guncang(0.4);
    api.pesan('Keempat obor menyala. Pintu terakhir terbuka!'); api.simpan();
  }

  const spots = [
    { name: 'Genta Kuno', x: 252, y: 674, range: 24, aksi(s, api) {
      if (s.arca) return false;
      ulangArca(); api.bunyi('genta'); api.pesan('Genta berdentang. Arca kembali ke tempat semula.'); return true;
    }, bicara: () => ({ lines: ['Genta perunggu ini kini diam.'] }) },
    { name: 'Prasasti', x: CX, y: 494, range: 22, bicara: () => ({ lines: ['"Ikutilah perjalanan sang surya."', '"Ia terbit di timur, condong ke selatan, terbenam di barat, lalu beristirahat di utara."'] }) },
    { name: 'Pancuran Suci', x: 250, y: 426, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Air suci mengalir dari mulut arca. Tenaga Jaka pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Air suci mengalir dari mulut arca. Kembalilah ke sini kalau terluka.'] } },
    { name: 'Altar', x: CX, y: 98, range: 26, lewati: s => s.quest < 7, bicara: s => ({ lines: [
      s.quest >= 27 ? 'Hijau, biru, dan jingga. Ketiga batu pamor berdenyut pelan, seperti jantung yang akhirnya tenang.'
        : s.quest >= 21 ? 'Ketiga lekuk di altar kosong. Pinggirnya tergores, bekas dicungkil dengan paksa.'
        : s.quest >= 8 ? 'Batu pertama bersinar hijau di altar. Dua lekuk di sampingnya masih kosong.' : 'Altar tua dengan tiga lekuk kosong.'] }) },
    ...obor.map(b => ({ name: 'Obor ' + b.arah, x: b.x, y: b.y + 2, range: 20, lewati: () => b.o.nyala, aksi(s, api) { nyalakan(b, api); return true; } })),
  ];

  let batuAltar = [];          // batu pamor yang sedang ada di altar
  function drawGround() {
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d'), r = Sprites.rng(77);
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    R(0, 0, PX, PY, '#17151f');
    const di = (x, y) => y >= 0 && y < H && x >= 0 && x < W && lantai[y][x];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const X = x * T, Y = y * T;
      if (di(x, y)) {
        const k = r();
        R(X, Y, 16, 16, k < 0.3 ? '#666a70' : k < 0.65 ? '#6e7278' : '#72777a');
        R(X, Y + 15, 16, 1, '#4d5058'); R(X + 15, Y, 1, 16, '#4d5058'); R(X, Y, 15, 1, '#80858a');
        if (k < 0.12) { R(X + 4, Y + 5, 5, 1, '#4d5058'); R(X + 8, Y + 6, 1, 4, '#4d5058'); }
        if (k > 0.9) { R(X + 2, Y + 9, 5, 3, '#4f7050'); R(X + 5, Y + 11, 5, 2, '#5c8058'); }
      } else if (di(x, y + 1) || di(x, y + 2)) {
        // muka dinding
        R(X, Y, 16, 16, '#494c57');
        for (let j = 0; j < 16; j += 5) { R(X, Y + j, 16, 1, '#33353f'); R(X + ((j / 5 + y) % 2 ? 4 : 11), Y + j, 1, 5, '#33353f'); R(X, Y + j + 1, 16, 1, '#5a5e6a'); }
        if (di(x, y + 1)) R(X, Y + 12, 16, 4, '#2a2b34');
        else R(X, Y, 16, 3, '#7b8088');
      } else if (di(x - 1, y) || di(x + 1, y) || di(x, y - 1) || di(x - 1, y - 1) || di(x + 1, y - 1) || di(x - 1, y + 1) || di(x + 1, y + 1) || di(x - 1, y + 2) || di(x + 1, y + 2)) {
        R(X, Y, 16, 16, '#2b2a36'); R(X + 3, Y + 3, 10, 10, '#312f3d');
      }
    }
    // bayangan di kaki dinding
    for (let y = 1; y < H; y++) for (let x = 0; x < W; x++) if (di(x, y) && !di(x, y - 1)) { g.fillStyle = 'rgba(15,12,25,.4)'; g.fillRect(x * T, y * T, 16, 5); }
    // alas arca
    for (const [x, y] of ALAS) { R(x * T, y * T, 16, 16, '#3a2c1c'); R(x * T + 1, y * T + 1, 14, 14, '#c08f45'); R(x * T + 3, y * T + 3, 10, 10, '#8f6430'); R(x * T + 6, y * T + 6, 4, 4, '#f2c55c'); }
    // lingkaran ukiran di ruang bos
    for (let a = 0; a < 6.28; a += 0.02) for (const [rad, col] of [[62, '#8d7448'], [59, '#4d5058'], [40, '#8d7448']]) R(Math.round(CX + Math.cos(a) * rad), Math.round(200 + Math.sin(a) * rad * 0.75), 2, 2, col);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; R(Math.round(CX + Math.cos(a) * 51) - 2, Math.round(200 + Math.sin(a) * 38) - 2, 5, 5, '#c08f45'); }
    // karpet jalan masuk
    R(338, 54 * T, 28, 64, '#702a28'); R(340, 54 * T, 24, 64, '#8f3a30'); R(337, 54 * T, 1, 64, '#c08f45'); R(366, 54 * T, 1, 64, '#c08f45');
    return c;
  }

  const harta = Peta.harta(put, spots, [
    { jenis: 'peti', id: 'candiA', x: 452, y: 672, koin: 20 }, { jenis: 'peti', id: 'candiB', x: 454, y: 420, barang: 'jamu', n: 1 },
  ]);

  return {
    harta, malam: true, dungeon: true, desaAsal: 'desa', tenang: s => s.quest >= 7,
    teksKalah: 'Ia siuman di pintu masuk candi. Pintu yang sudah terbuka tetap terbuka.',
    bos: {
      modul: null, nama: 'Buto Ijo', selesai: s => s.quest >= 7, pergi: s => s.quest === 26, pintu: { atur: tutup => pintuBos.atur(!tutup) },
      potret: Sprites.buto.raung, potretKalah: Sprites.buto.lemas,
      intro: ['Grrr... manusia lagi!', 'Kalian mengambil, mengambil, dan terus mengambil. Pusaka ini tidak akan kuserahkan!'],
      menang: ['Cukup... aku menyerah. Kau kuat, anak pandai besi.', 'Tahukah kau batu di dalam bilah keris itu? Itu jantung hutan ini. Leluhurmu mengambilnya dari altar ini.',
        'Sejak itu hutan perlahan mati. Aku hanya ingin membawanya pulang.', 'Tapi terkurung dalam besi, batu itu malah membuat tuyul dan leak mengamuk. Aku tak tahu cara melepasnya.',
        'Jaka: "Ayahku pandai besi. Ia pasti bisa. Aku berjanji batu itu akan kembali ke sini."', 'Janji manusia... Baiklah. Sekali ini, aku percaya.', 'Jaka menerima keris pusaka!'],
      saatMenang(s) { s.quest = 7; },
    },
    id: 'candi', nama: 'Di Dalam Candi', T, W, H, PX, PY, solid, walls, objects, spots, lampu, drawGround, dorong,
    npcs: [], chickens: [], sparkles: [],
    enemies: [{ type: 'tuyul', x: 280, y: 450 }, { type: 'tuyul', x: 424, y: 450 }],
    start: { x: CX, y: 906, dir: 'up' },
    keluar: p => p.y > 58 * T - 6 ? 'hutan' : null,
    gambarAtas(g, time) {
      batuAltar.forEach((w, i) => { const x = CX - 9 + i * 9, y = 77 + Math.round(Math.sin(time * 2 + i) * 1); g.globalAlpha = 0.25; g.fillStyle = w; g.fillRect(x - 5, y - 5, 10, 10); g.globalAlpha = 1; g.fillStyle = '#2b1a17'; g.fillRect(x - 3, y - 3, 6, 7); g.fillStyle = w; g.fillRect(x - 2, y - 2, 4, 5); g.fillStyle = '#ffffff'; g.fillRect(x - 1, y - 2, 1, 2); });
    },
    saatMasuk(s) {
      batuAltar = ['#7fd06a', '#5fc8e8', '#ff9a3c'].slice(0, s.quest >= 27 ? 3 : s.quest >= 8 && s.quest < 21 ? 1 : 0);
      if (s.arca) arca.forEach((a, i) => { [a.tx, a.ty] = ALAS[i]; a.px = a.tx * T; a.py = a.ty * T; a.kunci = true; letak(a); pasang(a); });
      else ulangArca();
      urutan.length = 0;
      for (const b of obor) setObor(b, !!s.obor);
      pintuObor.atur(!!s.arca); pintuBos.atur(!!s.obor);
    },
    update(dt) {
      for (const a of arca) {
        const tx = a.tx * T, ty = a.ty * T;
        if (a.px === tx && a.py === ty) continue;
        const v = 70 * dt, ke = (p, t) => Math.abs(t - p) <= v ? t : p + Math.sign(t - p) * v;
        a.px = ke(a.px, tx); a.py = ke(a.py, ty); pasang(a);
      }
    },
  };
})();
