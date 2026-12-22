// Di dalam kapal batu: teka-teki lonceng, ruang awak kapal, dan geladak Nakhoda Batu.
const Kapal = (() => {
  const T = Peta.T, W = 44, H = 60, PX = W * T, PY = H * T, CX = 352;
  const lantai = Peta.grid(W, H), solid = Peta.grid(W, H), fill = Peta.fill;
  fill(lantai, 12, 4, 31, 19); fill(lantai, 21, 20, 22, 23);
  fill(lantai, 12, 24, 31, 37); fill(lantai, 21, 38, 22, 41);
  fill(lantai, 13, 42, 30, 53); fill(lantai, 21, 54, 22, 57);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) solid[y][x] = lantai[y][x] ? 0 : 1;

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  for (const [x, y] of [[222, 700], [482, 700], [222, 852], [482, 852], [206, 408], [498, 408], [206, 588], [498, 588], [206, 84], [498, 84], [270, 312], [434, 312]]) { put('obor', x, y, [6, 4]); lampu.push({ x, y: y - 20, r: 54 }); }
  for (const [x, y] of [[240, 440], [464, 440], [240, 540], [464, 540]]) put('tiangKapal', x, y, [14, 10]);
  for (const [x, y] of [[220, 780], [236, 790], [484, 780], [300, 408], [316, 412], [490, 500]]) put('petiKemas', x, y, [18, 12]);
  put('gentong', 470, 850, [10, 6]); put('gentong', 400, 404, [10, 6]);

  const pintuLonceng = Peta.penghalang(objects, walls, put('pintuKayu', CX, 40 * T, [32, 14]));
  const pintuBos = Peta.penghalang(objects, walls, put('pintuKayu', CX, 22 * T, [32, 14]));

  // ---------- TEKA-TEKI LONCENG ----------
  const NADA = [392, 494, 587, 784];
  const lonceng = [[264, 752], [322, 734], [382, 734], [440, 752]].map(([x, y], i) => ({ i, x, y, o: put('lonceng', x, y, [14, 6]) }));
  let urutan = [], masukan = [], putar = -1, tunggu = 0;
  function bunyikan(l, api) { l.o.kilau = 0.45; api.nada(NADA[l.i], NADA[l.i] * 0.995, 0.9, 'sine', 0.16); api.nada(NADA[l.i] * 2.7, NADA[l.i] * 2.7, 0.3, 'sine', 0.05); }
  function pukul(l, api) {
    if (putar >= 0) return;
    bunyikan(l, api);
    if (api.S.lonceng) return;
    if (!urutan.length) { api.pesan('Lonceng berdentang, tapi tak terjadi apa-apa. Mungkin ada petunjuk di roda kemudi.'); return; }
    masukan.push(l.i);
    if (urutan[masukan.length - 1] !== l.i) { masukan = []; api.pesan('Nadanya salah. Dengarkan lagi dari roda kemudi.'); api.bunyi('tang'); return; }
    if (masukan.length < urutan.length) return;
    api.S.lonceng = true; pintuLonceng.atur(false); api.bunyi('penting'); api.guncang(0.4); api.pesan('Nadanya tepat! Pintu palka terbuka.'); api.simpan();
  }

  // ---------- MERIAM DI GELADAK ----------
  const meriam = [[208, 142, 1], [496, 192, -1], [208, 246, 1], [496, 296, -1]].map(([x, y, arah]) => ({ x, y, arah, isi: 0, o: put(arah > 0 ? 'meriamKanan' : 'meriamKiri', x, y, [24, 10]) }));

  const spots = [
    { name: 'Roda Kemudi', x: CX, y: 804, range: 24, aksi(s, api) {
      if (s.lonceng) return false;
      if (putar >= 0) return true;
      if (!urutan.length) urutan = Array.from({ length: 4 }, (_, i) => [0, 1, 2, 3][Math.random() * 4 | 0]);
      masukan = []; putar = 0; tunggu = 0.5; api.pesan('Roda berputar sendiri. Ingat urutan loncengnya!');
      return true;
    }, bicara: () => ({ lines: ['Roda kemudi ini sudah diam.'] }) },
    { name: 'Gentong Air Tawar', x: 470, y: 852, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Air tawar simpanan awak kapal. Tenaga Jaka pulih sepenuhnya!'], after() { s.nyawa = s.maks; } } : { lines: ['Masih penuh air tawar. Kembalilah ke sini kalau terluka.'] } },
    { name: 'Gentong Air Tawar', x: 400, y: 406, range: 22, bicara: s => s.nyawa < s.maks
      ? { lines: ['Air tawar simpanan awak kapal. Tenaga Jaka pulih sepenuhnya!'], after() { s.nyawa = s.maks; } } : { lines: ['Masih penuh air tawar.'] } },
    ...lonceng.map(l => ({ name: 'Lonceng', x: l.x, y: l.y + 2, range: 20, aksi(s, api) { pukul(l, api); return true; } })),
    ...meriam.map(m => ({ name: 'Meriam', x: m.x, y: m.y + 2, range: 30, aksi(s, api) {
      const b = api.bos();
      if (!Nakhoda.aktif(b)) return false;
      if (m.isi > 0) { api.pesan('Meriam ini sedang diisi ulang.', 1.5); return true; }
      m.isi = 4; Nakhoda.tembak(b, m, api); return true;
    }, bicara: () => ({ lines: ['Meriam tua yang masih berisi mesiu. Moncongnya mengarah ke tengah geladak.'] }) })),
  ];
  put('kemudi', CX, 802, [20, 8]);
  const harta = Peta.harta(put, spots, [
    { jenis: 'peti', id: 'kapalA', x: 480, y: 440 - 26, koin: 30 }, { jenis: 'peti', id: 'kapalB', x: 224, y: 500, barang: 'jamu', n: 1 },
  ]);

  function drawGround() {
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d'), r = Sprites.rng(31);
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    R(0, 0, PX, PY, '#0f1a24');
    const di = (x, y) => y >= 0 && y < H && x >= 0 && x < W && lantai[y][x];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const X = x * T, Y = y * T;
      if (di(x, y)) for (let j = 0; j < 2; j++) {
        const k = r();
        R(X, Y + j * 8, 16, 8, k < 0.3 ? '#6b5a4c' : k < 0.7 ? '#74624f' : '#7b6956'); R(X, Y + j * 8 + 7, 16, 1, '#463a33'); R(X, Y + j * 8, 16, 1, '#8b7862');
        if ((x + j * 2 + y) % 4 === 0) { R(X, Y + j * 8, 1, 8, '#463a33'); R(X + 2, Y + j * 8 + 3, 1, 1, '#33404a'); }
        if (k > 0.94) R(X + 4, Y + j * 8 + 2, 6, 3, '#4f7a72');
      } else if (di(x, y + 1) || di(x, y + 2)) {
        R(X, Y, 16, 16, '#4c5560'); for (let j = 0; j < 16; j += 5) { R(X, Y + j, 16, 1, '#323a44'); R(X, Y + j + 1, 16, 1, '#616c78'); }
        if (di(x, y + 1)) R(X, Y + 13, 16, 3, '#252c35'); else R(X, Y, 16, 3, '#8a96a1');
        if (r() < 0.12) { R(X + 5, Y + 6, 3, 3, '#d9cdb0'); R(X + 6, Y + 7, 1, 1, '#4c5560'); }
      } else if ([-1, 0, 1].some(i => [-1, 0, 1, 2].some(j => di(x + i, y + j)))) R(X, Y, 16, 16, '#212b36');
    }
    for (let y = 1; y < H; y++) for (let x = 0; x < W; x++) if (di(x, y) && !di(x, y - 1)) { g.fillStyle = 'rgba(8,14,22,.4)'; g.fillRect(x * T, y * T, 16, 5); }
    // lambang jangkar di geladak
    for (let a = 0; a < 6.28; a += 0.02) R(Math.round(CX + Math.cos(a) * 56), Math.round(196 + Math.sin(a) * 42), 2, 2, '#a98f5a');
    R(CX - 2, 168, 5, 52, '#a98f5a'); R(CX - 14, 178, 29, 4, '#a98f5a'); R(CX - 18, 208, 5, 8, '#a98f5a'); R(CX + 14, 208, 5, 8, '#a98f5a'); R(CX - 16, 216, 33, 5, '#a98f5a');
    return c;
  }

  return {
    id: 'kapal', nama: 'Kapal Batu', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu, malam: true, dungeon: true, drawGround,
    teksKalah: 'Ia siuman di pintu masuk kapal. Pintu yang sudah terbuka tetap terbuka.', desaAsal: 'karang',
    npcs: [], chickens: [], sparkles: [], tenang: s => s.quest >= 13,
    enemies: [{ type: 'awak', x: 300, y: 480 }, { type: 'awak', x: 404, y: 480 }, { type: 'awak', x: CX, y: 440 }, { type: 'kepiting', x: 280, y: 560 }, { type: 'kepiting', x: 430, y: 560 }],
    start: { x: CX, y: 906, dir: 'up' }, keluar: p => p.y > 58 * T - 6 ? 'bakau' : null,
    saatMasuk(s) { urutan = []; masukan = []; putar = -1; for (const m of meriam) m.isi = 0; pintuLonceng.atur(!s.lonceng); pintuBos.atur(!s.kunciKapal); },
    saatBersih(api) {
      if (api.S.kunciKapal) return;
      api.S.kunciKapal = true; pintuBos.atur(false); api.bunyi('penting'); api.guncang(0.3); api.pesan('Awak terakhir menjatuhkan kunci. Pintu geladak terbuka!'); api.simpan();
    },
    update(dt, api) {
      for (const l of lonceng) l.o.kilau = Math.max(0, (l.o.kilau || 0) - dt);
      for (const m of meriam) { m.isi = Math.max(0, m.isi - dt); m.o.kilau = m.isi <= 0 && Nakhoda.aktif(api.bos()) && Math.sin(performance.now() / 160) > 0.3 ? 0.1 : 0; }
      if (putar >= 0 && (tunggu -= dt) <= 0) {
        if (putar >= urutan.length) { putar = -1; api.pesan('Sekarang giliranmu. Pukul loncengnya!'); return; }
        bunyikan(lonceng[urutan[putar++]], api); tunggu = 0.75;
      }
    },
    bos: {
      modul: null, pintu: pintuBos, nama: 'Nakhoda Batu', selesai: s => s.quest >= 13,
      potret: Sprites.nakhoda.jalan[0], potretKalah: Sprites.nakhoda.lemas,
      intro: ['Siapa berani naik ke kapalku tanpa izin?', 'Lentera itu... dari mana kau mendapatkannya? TIDAK! Aku tak punya ibu! Aku nakhoda!'],
      menang: ['Cahaya itu... aku ingat. Tiap malam kulihat dari laut, dan tiap malam aku pura-pura tak melihatnya.', 'Aku malu, bukan karena Ibu miskin. Aku malu karena aku pergi terlalu lama.',
        'Jaka: "Beliau sudah lama memaafkanmu."', '...Benarkah? Maka sampaikan maafku kepadanya. Dan ambillah batu ini.', 'Dukun Ki Durgasana menanamnya di dadaku. Ia mengumpulkan ketiganya untuk menguasai Kotaraja. Batu terakhir ada di gunung.', 'Jaka menerima Batu Pamor Samudra!'],
      saatMenang(s) { s.quest = 13; s.batu2 = true; },
    },
  };
})();
