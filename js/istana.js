// Di dalam istana: ubin jejak, cermin jiwa, dan singgasana yang direbut Ki Durgasana.
const Istana = (() => {
  const T = Peta.T, W = 44, H = 60, PX = W * T, PY = H * T, CX = 352;
  const lantai = Peta.grid(W, H), solid = Peta.grid(W, H), fill = Peta.fill;
  fill(lantai, 12, 4, 31, 19); fill(lantai, 21, 20, 22, 23);
  fill(lantai, 10, 24, 33, 37); fill(lantai, 21, 38, 22, 41);
  fill(lantai, 11, 42, 32, 53); fill(lantai, 21, 54, 22, 57);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) solid[y][x] = lantai[y][x] ? 0 : 1;

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  for (const [x, y] of [[190, 694], [514, 694], [190, 856], [514, 856], [174, 602], [530, 602], [174, 404], [530, 404], [206, 86], [498, 86], [206, 312], [498, 312]]) { put('obor', x, y, [6, 4]); lampu.push({ x, y: y - 20, r: 56 }); }
  for (const [x, y] of [[222, 780], [482, 780], [290, 412], [414, 412]]) put('pilarIstana', x, y, [14, 8]);
  put('gentong', 482, 856, [10, 6]); put('gentong', 252, 604, [10, 6]);
  const pintuUbin = Peta.penghalang(objects, walls, put('pintuIstana', CX, 42 * T, [32, 14]));
  const pintuBos = Peta.penghalang(objects, walls, put('pintuIstana', CX, 22 * T, [32, 14]));

  // ---------- UBIN JEJAK ----------
  // 5 x 4 ubin, dua di antaranya terisi guci. Tiap ubin hanya boleh diinjak sekali.
  const UX = 272, UY = 704, US = 32, KOL = 5, BAR = 4, GUCI = [6, 13];
  for (const n of GUCI) put('guci', UX + (n % KOL + 0.5) * US, UY + (Math.floor(n / KOL) + 0.5) * US + 9, [26, 20]);
  let jejak = [], kini = -1;
  const ubinDi = p => {
    const x = p.x - UX, y = p.y - 3 - UY;
    if (x < 0 || y < 0 || x >= KOL * US || y >= BAR * US) return -2;                       // di luar kotak
    const sx = x % US, sy = y % US;
    return sx < 7 || sx > US - 7 || sy < 7 || sy > US - 7 ? -1 : Math.floor(y / US) * KOL + Math.floor(x / US);
  };
  function updateUbin(p, api) {
    const n = ubinDi(p);
    if (n === -2) { if (jejak.length) { jejak = []; api.bunyi('tang'); api.pesan('Cahayanya padam. Semua ubin harus menyala tanpa keluar dari kotak.'); } kini = -1; return; }
    if (n < 0 || n === kini) return;
    kini = n;
    if (jejak.includes(n)) { jejak = [n]; api.bunyi('tang'); api.pesan('Ubin itu sudah diinjak. Jejaknya dimulai lagi dari sini.'); return; }
    jejak.push(n); api.nada(330 * Math.pow(2, jejak.length / 12), 330 * Math.pow(2, jejak.length / 12), 0.18, 'triangle', 0.08);
    if (jejak.length < KOL * BAR - GUCI.length) return;
    api.S.ubin = true; pintuUbin.atur(false); api.bunyi('penting'); api.guncang(0.3); api.pesan('Semua ubin menyala. Pintunya terbuka!'); api.simpan();
  }

  // ---------- CERMIN JIWA ----------
  // Bayangan Jaka bergerak terbalik kiri-kanan. Keduanya harus berdiri di pasangan lambang.
  put('pilarIstana', CX + 88, 446, [16, 14]);
  put('mejaUkir', CX + 152, 550, [48, 12]);
  put('cerminJiwa', CX, 586, null);
  const PASANG = [{ a: [CX - 120, 440], b: [CX + 72, 440], warna: '#8fd06a' }, { a: [CX - 152, 500], b: [CX + 152, 560], warna: '#e8a24a' }];
  let bayang = null, lalu = null, kena = [false, false];
  const dekat = (q, [x, y]) => Math.abs(q.x - x) < 11 && Math.abs(q.y - y) < 10;
  function ulangBayang(p) { bayang = { x: 2 * CX - p.x, y: p.y, dir: p.dir, walk: 0 }; lalu = { x: p.x, y: p.y }; }
  function updateBayang(p, api) {
    if (p.y > 607 || p.y < 390) { bayang = null; return; }
    if (!bayang) ulangBayang(p);
    const dx = p.x - lalu.x, dy = p.y - lalu.y;
    lalu = { x: p.x, y: p.y };
    if (dx || dy) { api.geserBenda(bayang, -dx, dy); bayang.walk += Math.hypot(dx, dy) / 10; }
    bayang.dir = { left: 'right', right: 'left' }[p.dir] || p.dir;
    PASANG.forEach((k, i) => {
      if (kena[i] || !(dekat(p, k.a) && dekat(bayang, k.b) || dekat(p, k.b) && dekat(bayang, k.a))) return;
      kena[i] = true; api.bunyi('genta'); api.puff(bayang.x, bayang.y - 8, k.warna, 12);
      if (!kena.every(Boolean)) { api.pesan('Sepasang lambang menyala! Tinggal satu pasang lagi.'); return; }
      api.S.bayang = true; bayang = null; api.bunyi('raung'); api.guncang(0.4); api.pesan('Bayangan itu pecah, dan para penjaga istana terbangun!', 4);
      for (const d of PENJAGA) api.panggil(d);
      api.simpan();
    });
  }
  const PENJAGA = [{ type: 'arca', x: 260, y: 460, bangun: true }, { type: 'arca', x: 444, y: 500, bangun: true }, { type: 'leak', x: CX, y: 430 }];

  const minum = (x, y) => ({ name: 'Gentong Air', x, y, range: 24, bicara: s => s.nyawa < s.maks
    ? { lines: ['Air melati simpanan istana. Tenaga Jaka pulih sepenuhnya!'], after() { s.nyawa = s.maks; } } : { lines: ['Masih penuh air melati. Kembalilah ke sini kalau terluka.'] } });
  const spots = [
    minum(482, 858), minum(252, 606),
    { name: 'Prasasti Ubin', x: 420, y: 692, range: 22, bicara: () => ({ lines: ['"Seorang raja menapaki tiap ubin sekali saja, dan tidak pernah mundur."'] }) },
    { name: 'Cermin Jiwa', x: CX, y: 588, range: 24, lewati: s => s.bayang, aksi(s, api) { if (!s.cerminJiwa) return false; ulangBayang(api.player); api.bunyi('genta'); api.pesan('Bayangan Jaka kembali ke sisi seberang.', 2); return true; },
      bicara: s => ({ lines: ['Di dalam cermin, bayangan Jaka melangkah keluar! Kalau Jaka ke kiri, ia ke kanan.', 'Di lantai ada dua pasang lambang. Jaka dan bayangannya harus berdiri di pasangan yang sama.', 'Bayangan itu bisa tertahan perabot. Sentuh cermin ini lagi kalau posisinya kacau.'], after() { s.cerminJiwa = true; } }) },
    { name: 'Singgasana', x: CX, y: 84, range: 26, bicara: s => ({ lines: [s.quest >= 26 ? 'Singgasana ini kembali menunggu pemiliknya yang sah.' : 'Singgasana Kotaraja.'] }) },
  ];
  put('prasasti', 420, 690, [14, 6]);
  const harta = Peta.harta(put, spots, [
    { jenis: 'wayang', id: 'wayang3', x: 500, y: 716 }, { jenis: 'peti', id: 'istanaA', x: 206, y: 716, barang: 'jamu', n: 1 }, { jenis: 'peti', id: 'istanaB', x: 484, y: 604, barang: 'sate', n: 2 },
  ]);

  function drawGround() {
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d'), r = Sprites.rng(77);
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const di = (x, y) => y >= 0 && y < H && x >= 0 && x < W && lantai[y][x];
    R(0, 0, PX, PY, '#1a1220');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const X = x * T, Y = y * T;
      if (di(x, y)) {
        const k = (x + y) % 2; R(X, Y, 16, 16, k ? '#8a5a44' : '#7d4f3c'); R(X, Y + 15, 16, 1, '#5f3a2e'); R(X + 15, Y, 1, 16, '#5f3a2e'); R(X, Y, 15, 1, k ? '#a87458' : '#976450');
        if (r() < 0.2) R(X + 3 + (r() * 8 | 0), Y + 4 + (r() * 8 | 0), 3, 1, '#9f6c52');
      } else if (di(x, y + 1) || di(x, y + 2)) {
        R(X, Y, 16, 16, '#7a2630'); R(X + 7, Y, 2, 16, '#8f3440');
        if (di(x, y + 1)) { R(X, Y + 10, 16, 6, '#4a1a24'); R(X, Y + 9, 16, 1, '#e3b34f'); } else { R(X, Y, 16, 4, '#e3b34f'); R(X, Y + 4, 16, 1, '#a5741d'); R(X + 5, Y + 9, 6, 6, '#c9952f'); R(X + 6, Y + 10, 4, 4, '#7a2630'); }
      } else if ([-1, 0, 1].some(i => [-1, 0, 1, 2].some(j => di(x + i, y + j)))) { R(X, Y, 16, 16, '#35202c'); R(X + 2, Y + 2, 12, 12, '#3d2633'); }
    }
    for (let y = 1; y < H; y++) for (let x = 0; x < W; x++) if (di(x, y) && !di(x, y - 1)) { g.fillStyle = 'rgba(20,8,16,.4)'; g.fillRect(x * T, y * T, 16, 5); }
    // permadani menuju singgasana
    for (const [y0, y1] of [[96, 380], [864, 928]]) { R(CX - 14, y0, 28, y1 - y0, '#8a1f2a'); R(CX - 14, y0, 2, y1 - y0, '#e3b34f'); R(CX + 12, y0, 2, y1 - y0, '#e3b34f'); for (let y = y0 + 8; y < y1; y += 16) { R(CX - 3, y, 6, 6, '#c9952f'); R(CX - 1, y + 2, 2, 2, '#8a1f2a'); } }
    // singgasana
    R(CX - 34, 64, 68, 22, '#5f3a2e'); R(CX - 34, 64, 68, 2, '#e3b34f'); R(CX - 34, 84, 68, 3, '#e3b34f'); R(CX - 15, 38, 30, 40, '#c9952f'); R(CX - 12, 42, 24, 24, '#8a1f2a'); R(CX - 18, 60, 5, 18, '#e3b34f'); R(CX + 13, 60, 5, 18, '#e3b34f'); R(CX - 12, 66, 24, 9, '#b53a40'); R(CX - 4, 32, 8, 8, '#ffd766');
    return c;
  }

  const peta = {
    id: 'istana', nama: 'Istana Kotaraja', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu, malam: true, dungeon: true, drawGround,
    gelap: 'rgba(24,12,40,.52)', terang: 92, desaAsal: 'kotaraja', UBIN: { UX, UY, US, KOL }, PASANG, bayang: () => bayang,
    teksKalah: 'Ia siuman di pintu istana. Pintu yang sudah terbuka tetap terbuka.',
    npcs: [], chickens: [], sparkles: [], tenang: s => s.quest >= 26, enemies: [],
    start: { x: CX, y: 906, dir: 'up' }, keluar: p => p.y > 58 * T - 6 ? 'kotaraja' : null,
    saatMasuk(s) {
      jejak = []; kini = -1; bayang = null; kena = [s.bayang, s.bayang];
      peta.enemies = s.bayang && !s.kunciIstana ? PENJAGA : [];
      pintuUbin.atur(!s.ubin); pintuBos.atur(!s.kunciIstana);
    },
    saatBersih(api) {
      if (!api.S.bayang || api.S.kunciIstana) return;
      api.S.kunciIstana = true; pintuBos.atur(false); api.bunyi('penting'); api.guncang(0.3); api.pesan('Penjaga terakhir runtuh. Pintu singgasana terbuka!'); api.simpan();
    },
    update(dt, api) {
      if (!api.main()) return;
      if (!api.S.ubin) updateUbin(api.player, api);
      if (api.S.cerminJiwa && !api.S.bayang) updateBayang(api.player, api);
      peta.selesai = api.S.ubin; peta.pecah = api.S.bayang;
    },
    gambarBawah(g, time) {
      for (let n = 0; n < KOL * BAR; n++) {
        if (GUCI.includes(n)) continue;
        const x = UX + (n % KOL) * US, y = UY + Math.floor(n / KOL) * US, on = peta.selesai || jejak.includes(n);
        g.fillStyle = '#4a2c2a'; g.fillRect(x + 1, y + 1, US - 2, US - 2); g.fillStyle = on ? (n === kini && !peta.selesai ? '#fff0b0' : '#f0c24b') : '#6b5560'; g.fillRect(x + 3, y + 3, US - 6, US - 6);
        g.fillStyle = on ? '#c9852a' : '#584450'; for (const [a, b] of [[14, 8], [14, 20], [8, 14], [20, 14]]) g.fillRect(x + a, y + b, 4, 4);
      }
      PASANG.forEach((k, i) => { for (const [x, y] of [k.a, k.b]) {
        const on = peta.pecah || kena[i]; g.fillStyle = '#3a2028'; g.fillRect(x - 11, y - 11, 22, 16); g.fillStyle = on ? '#fff6dd' : k.warna; g.fillRect(x - 9, y - 9, 18, 12); g.fillStyle = '#3a2028';
        if (i) { g.fillRect(x - 5, y - 5, 10, 4); } else { g.fillRect(x - 2, y - 7, 4, 8); g.fillRect(x - 5, y - 5, 10, 4); }
      } });
    },
    gambarAtas(g, time) {
      if (!bayang) return;
      const x = Math.round(bayang.x), y = Math.round(bayang.y), f = lalu && bayang.walk % 4 | 0;
      g.globalAlpha = 0.82; g.drawImage(Sprites.warnai(Sprites.chars.jaka[bayang.dir][f], '#5b3c8a'), x - 8, y - 20 - f % 2); g.globalAlpha = 1;
      g.fillStyle = `rgba(170,130,240,${0.4 + 0.3 * Math.sin(time * 5)})`; g.fillRect(x - 5, y + 1, 11, 1);
    },
    bos: {
      modul: null, jauh: 90, pintu: pintuBos, nama: 'Ki Durgasana', selesai: s => s.quest >= 26,
      potret: Sprites.durga.jalan[0], potretKalah: Sprites.durga.lemas,
      intro: ['Akhirnya. Si anak pandai besi mengantarkan sendiri dua batu terakhirku.', 'Kedua batu di tas Jaka bergetar, lalu melesat ke tangan Ki Durgasana!', 'Hutan, laut, gunung! Kemarahan Buto, malu Malin, malam Sangkuriang. Semua luka lama itu tenaga bagiku!', 'Jaka: "Mereka semua sudah sembuh. Tinggal kau yang masih menggenggamnya."', 'Kurang ajar! Bersujudlah, atau jadilah arca!'],
      menang: ['Tidak... batu-batu itu menolakku! Tanganku... kenapa kakiku dingin sekali?', 'Kutukan yang ia curi berbalik kepadanya. Perlahan jubah hitam itu berubah menjadi batu.', 'Ki Durgasana menjadi arca ke-1000.', 'Di pelataran timur, Roro Jonggrang menarik napas pertamanya sesudah seribu tahun.', 'Dari singgasana terdengar suara lirih. Baginda Raja membuka mata.', 'Jaka mendapatkan kembali ketiga batu pamor!'],
      saatMenang(s) { s.quest = 26; s.pamor = true; },
    },
  };
  return peta;
})();
