// Bab 7 — Pantai Seger: teka-teki jalan karang surut bercahaya nyale, dan arena bos Panglima Ombak.
const Seger = (() => {
  const T = Peta.T, W = 44, H = 58, PX = W * T, PY = H * T, CX = 352;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const lantai = grid(), solid = grid();

  fill(lantai, 18, 48, 25, 56); // pantai selatan (masuk)
  fill(lantai, 21, 45, 22, 48);
  fill(lantai, 12, 30, 31, 44); // teluk karang teka-teki pasang-surut & cahaya nyale
  fill(lantai, 21, 20, 22, 29); // jalur karang menuju arena bos
  fill(lantai, 12, 4, 31, 19);  // arena karang Panglima Ombak (x=192..512, y=64..320)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!lantai[y][x]) solid[y][x] = 1;

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  const pintuBos = Peta.penghalang(objects, walls, put('pintuBatu', CX, 386, [32, 16]));

  // ---------- TEKA-TEKI JALAN KARANG SURUT & CAHAYA NYALE ----------
  // Air surut & pasang bergantian (siklus 9 detik: 5.5d surut aman bercahaya nyale, 3.5d pasang tinggi).
  // Jaka mengikuti jalur cahaya nyale saat air surut untuk menyentuh 3 Batu Nyale (atau tekan E di ketiganya) guna membuka gerbang karang!
  const BATU_NYALE = [
    { id: 'ny0', x: 244, y: 662, o: put('batuKarang', 244, 662, [24, 12]) },
    { id: 'ny1', x: 454, y: 586, o: put('batuKarang', 454, 586, [24, 12]) },
    { id: 'ny2', x: 352, y: 512, o: put('batuKarang', 352, 512, [24, 12]) },
  ];
  const JALUR_SURUT = [
    { x: 224, y: 636, w: 256, h: 40 },
    { x: 428, y: 564, w: 56, h: 86 },
    { x: 224, y: 564, w: 256, h: 36 },
    { x: 324, y: 492, w: 56, h: 84 },
  ];
  // Zona pasang di sekitar jalur karang: bila air pasang naik & Jaka berdiri di luar pulau aman, ombak mendorong/melukai pelan
  const ZONA_TELUK = { x: 192, y: 500, w: 320, h: 196 };

  put('gentong', 416, 836, [10, 6]);
  for (const [x, y] of [[296, 822], [408, 822], [206, 684], [498, 684], [206, 502], [498, 502], [228, 286], [476, 286], [228, 112], [476, 112]]) {
    put('obor', x, y, [6, 4]); lampu.push({ x, y: y - 16, r: 58 });
  }

  let pasangT = 0;
  const sedangSurut = () => (pasangT % 9) < 5.8;
  function segarkan(s) {
    if (!s.nyaleBatu) s.nyaleBatu = {};
    for (const b of BATU_NYALE) b.o.kilau = (s.jalanNyale || s.nyaleBatu[b.id]) ? 1 : 0;
    pintuBos.atur(!s.jalanNyale);
  }

  const spots = [
    { name: 'Gentong Air Tawar', x: 416, y: 838, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air tawar dingin. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Air tawar di pinggir pantai karang. Kembalilah ke sini bila terluka.'] } },
    { name: 'Prasasti Pasang Surut', x: 308, y: 786, range: 24, bicara: () => ({ lines: [
      '"Saat laut surut, cahaya nyale berpendar menandai jalan karang yang aman."',
      '"Nyalakan ketiga Batu Nyale selagi air surut untuk membuka jalan menuju arena karang utara."',
    ] }) },
    ...BATU_NYALE.map((b, idx) => ({
      name: `Batu Nyale ${idx + 1}`, x: b.x, y: b.y + 6, range: 28,
      aksi(s, api) {
        if (!s.nyaleBatu) s.nyaleBatu = {};
        if (s.jalanNyale || s.nyaleBatu[b.id]) return false;
        if (!sedangSurut()) { api.pesan('Tunggu sebentar sampai air surut dan cahaya nyale berpendar!', 2.2); return true; }
        s.nyaleBatu[b.id] = true;
        api.bunyi('genta'); api.puff(b.x, b.y - 10, '#8ff7d4', 10);
        const n = BATU_NYALE.filter(q => s.nyaleBatu[q.id]).length;
        if (n >= 3) {
          s.jalanNyale = true;
          api.bunyi('penting'); api.guncang(0.22);
          api.pesan('Ketiga Batu Nyale berpendar! Jalan karang menuju Panglima Ombak terbuka!', 3.2);
        } else {
          api.pesan(`Batu Nyale menyala! (${n} dari 3)`, 2.2);
        }
        segarkan(s); api.simpan();
        return true;
      },
      bicara: () => ({ lines: ['Batu karang ini sudah berpendar dengan cahaya nyale keemasan.'] }),
    })),
  ];
  put('prasasti', 308, 784, [14, 6]);

  const harta = Peta.harta(put, spots, [
    { jenis: 'songket', id: 'songket3', x: 204, y: 580 },
    { jenis: 'peti', id: 'segerA', x: 490, y: 520, koin: 55 },
    { jenis: 'peti', id: 'segerB', x: 212, y: 696, barang: 'sate', n: 2 },
  ]);

  function drawGround() {
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d'), r = Sprites.rng(727);
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const di = (x, y) => y >= 0 && y < H && x >= 0 && x < W && lantai[y][x];
    R(0, 0, PX, PY, '#173647');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const X = x * T, Y = y * T;
      if (di(x, y)) {
        const k = r();
        R(X, Y, 16, 16, k < 0.35 ? '#d9c39e' : k < 0.72 ? '#e3cfa9' : '#c9b28d');
        R(X, Y + 15, 16, 1, '#a89270'); R(X + 15, Y, 1, 16, '#a89270');
      } else if (di(x, y + 1) || di(x, y + 2)) {
        R(X, Y, 16, 16, '#4f6470');
        for (let j = 0; j < 16; j += 5) { R(X, Y + j, 16, 1, '#31424d'); R(X, Y + j + 1, 16, 1, '#6c8491'); }
      } else if ([-1, 0, 1].some(i => [-1, 0, 1, 2].some(j => di(x + i, y + j)))) {
        R(X, Y, 16, 16, '#234a5e'); R(X + 3, Y + 3, 10, 10, '#2c5e75');
      }
    }
    return c;
  }

  return {
    id: 'seger', nama: 'Pantai Seger', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu,
    malam: true, dungeon: true, gelap: 'rgba(28,18,38,.42)', terang: 98, desaAsal: 'sade', drawGround,
    tenang: s => s.quest >= 44,
    teksKalah: 'Ia siuman di tepi pasir Pantai Seger. Batu Nyale yang sudah menyala tetap berpendar.',
    npcs: [], chickens: [], sparkles: [],
    enemies: [
      { type: 'bajangLaut', x: 268, y: 620 },
      { type: 'bajangLaut', x: 432, y: 620 },
      { type: 'bajangLaut', x: 352, y: 540 },
    ],
    start: { x: CX, y: 876, dir: 'up' }, keluar: p => p.y > 56 * T - 6 ? 'bukit' : null,
    saatMasuk(s) { pasangT = 0; segarkan(s); },
    update(dt, api) {
      pasangT += dt;
      if (!api.main() || api.S.jalanNyale) return;
      const p = api.player;
      const diTeluk = p.x > ZONA_TELUK.x && p.x < ZONA_TELUK.x + ZONA_TELUK.w && p.y > ZONA_TELUK.y && p.y < ZONA_TELUK.y + ZONA_TELUK.h;
      const diJalur = JALUR_SURUT.some(r => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h);
      if (diTeluk && !sedangSurut() && !diJalur) api.geser(0, 52 * dt);
    },
    gambarBawah(g, time) {
      const surut = sedangSurut();
      if (!surut) {
        g.fillStyle = 'rgba(32, 118, 145, 0.42)';
        g.fillRect(ZONA_TELUK.x, ZONA_TELUK.y, ZONA_TELUK.w, ZONA_TELUK.h);
      }
      // Jalur karang bercahaya nyale (berpendar terang saat air surut!)
      for (const r of JALUR_SURUT) {
        g.fillStyle = surut ? 'rgba(130, 245, 210, 0.32)' : 'rgba(95, 195, 215, 0.14)';
        g.fillRect(r.x, r.y, r.w, r.h);
        if (surut) {
          g.fillStyle = '#ffe98a';
          for (let x = r.x + 12; x < r.x + r.w - 8; x += 28) {
            const ox = Math.round(Math.sin(time * 3 + x) * 3);
            g.fillRect(x + ox, r.y + (r.h >> 1), 3, 3);
          }
        }
      }
    },
    bos: {
      modul: null, pintu: pintuBos, nama: 'Panglima Ombak', selesai: s => s.quest >= 44,
      potret: Sprites.ombak.raung, potretKalah: Sprites.ombak.lemas,
      intro: [
        'Dari pecahan ombak subuh, amarah ketiga pangeran menyatu menjadi sosok raksasa air — Panglima Ombak!',
        'Bila tiada yang mau mengalah, biarlah gelombang menelan seluruh teluk ini!',
        'Jaka: "Putri Mandalika telah menjadi cahaya nyale untuk menghentikan perang! Lihatlah karang yang bercahaya di bawah kaki kita!"',
        'Tunjukkan kau sanggup berdiri di atas cahaya itu menghadapi tiga gelombangku!',
      ],
      menang: [
        'Gelombangku pecah... bahkan amarah terbesar pun mereda di depan cahaya fajar.',
        'Jaka: "Tidak ada lagi yang perlu bertempur. Kembalilah menjadi laut yang tenang."',
        'Sosok ombak raksasa itu luruh menjadi buih putih bercahaya nyale. Kembalilah kepada Pangeran Rinjani di Desa Sade!',
      ],
      saatMenang(s) { s.quest = 44; },
    },
  };
})();
