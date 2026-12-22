// Bab 6 — Halaman Pura Kuno: teka-teki urutan lentera & bunyi kentongan (Bale Kulkul), dan ruang Rangda.
const Pura = (() => {
  const T = Peta.T, W = 44, H = 58, PX = W * T, PY = H * T, CX = 352;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const lantai = grid(), solid = grid();

  fill(lantai, 18, 48, 25, 56); // ruang masuk selatan
  fill(lantai, 21, 44, 22, 48);
  fill(lantai, 11, 29, 32, 43); // pelataran teka-teki 4 lentera & bale kulkul
  fill(lantai, 21, 20, 22, 28); // lorong menuju halaman bos
  fill(lantai, 12, 4, 31, 19);  // halaman bos Rangda (x=192..512, y=64..320)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!lantai[y][x]) solid[y][x] = 1;

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  const pintuBos = Peta.penghalang(objects, walls, put('pintuBatu', CX, 386, [32, 16]));

  // ---------- TEKA-TEKI KENTONGAN & 4 LENTERA ----------
  // Urutan benar: 0 (Barat Daya) -> 2 (Timur Laut) -> 1 (Timur Daya) -> 3 (Barat Laut)
  const URUTAN = [0, 2, 1, 3];
  const NADA_LENTERA = [392, 494, 587, 740];
  const lentera = [
    { idx: 0, nama: 'Lentera Barat Daya', x: 248, y: 636, o: put('lenteraBali', 248, 636, [14, 10]), kilau: 0 },
    { idx: 1, nama: 'Lentera Timur Daya', x: 456, y: 636, o: put('lenteraBali', 456, 636, [14, 10]), kilau: 0 },
    { idx: 2, nama: 'Lentera Timur Laut', x: 456, y: 524, o: put('lenteraBali', 456, 524, [14, 10]), kilau: 0 },
    { idx: 3, nama: 'Lentera Barat Laut', x: 248, y: 524, o: put('lenteraBali', 248, 524, [14, 10]), kilau: 0 },
  ];
  put('baleKulkul', CX, 600, [34, 16]);
  put('meru', 208, 126, [38, 16]);
  put('meru', 496, 126, [38, 16]);
  put('gentong', 416, 836, [10, 6]);

  for (const [x, y] of [[296, 822], [408, 822], [204, 668], [500, 668], [204, 492], [500, 492], [228, 286], [476, 286], [228, 112], [476, 112]]) {
    put('oborCandi', x, y, [8, 4]); lampu.push({ x, y: y - 22, r: 58 });
  }

  let langkah = 0, demoT = 0, demoIdx = -1;
  function segarkan(s) {
    for (let i = 0; i < lentera.length; i++) {
      const nyala = s.lenteraPura || URUTAN.slice(0, langkah).includes(i);
      lentera[i].o.img = nyala ? Sprites.lenteraBaliNyala : Sprites.lenteraBaliMati;
      lentera[i].o.nyala = nyala;
    }
    pintuBos.atur(!s.lenteraPura);
  }

  const spots = [
    { name: 'Gentong Air Suci', x: 416, y: 838, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air tirtha yang sejuk. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Air suci di gentong batu. Kembalilah ke sini bila terluka.'] } },
    { name: 'Bale Kulkul Pura', x: CX, y: 608, range: 32, aksi(s, api) {
      if (s.lenteraPura) return false;
      demoIdx = 0; demoT = 0.05;
      api.pesan('Perhatikan kilau & bunyi kentongan — nyalakan 4 lentera sesuai urutannya!', 3.6);
      return true;
    }, bicara: () => ({ lines: ['Bale Kulkul ini sudah memandu keempat lentera menyala dengan benar.'] }) },
    ...lentera.map(l => ({
      name: l.nama, x: l.x, y: l.y + 4, range: 26,
      aksi(s, api) {
        if (s.lenteraPura) return false;
        if (URUTAN[langkah] === l.idx) {
          langkah++;
          api.nada(NADA_LENTERA[l.idx], NADA_LENTERA[l.idx], 0.35, 'triangle', 0.1);
          api.puff(l.x, l.y - 12, '#ffe08a', 10);
          if (langkah >= URUTAN.length) {
            s.lenteraPura = true;
            api.bunyi('penting'); api.guncang(0.24);
            api.pesan('Keempat lentera menyala serentak! Gerbang menuju halaman pura terbuka!', 3.2);
          } else {
            api.pesan(`Benar! Lentera ke-${langkah} dari 4 menyala.`, 2);
          }
          segarkan(s); api.simpan();
        } else {
          langkah = 0;
          api.bunyi('luka');
          api.pesan('Urutannya keliru — bunyikan Bale Kulkul di tengah untuk melihat urutan cahaya lagi!', 2.8);
          segarkan(s);
        }
        return true;
      },
      bicara: () => ({ lines: ['Lentera pura menyala terang menjaga pelataran.'] }),
    })),
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'kamboja', id: 'kamboja3', x: 204, y: 580 },
    { jenis: 'peti', id: 'puraA', x: 492, y: 580, koin: 50 },
    { jenis: 'peti', id: 'puraB', x: 204, y: 650, barang: 'sate', n: 2 },
  ]);

  function drawGround() {
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d'), r = Sprites.rng(626);
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const di = (x, y) => y >= 0 && y < H && x >= 0 && x < W && lantai[y][x];
    R(0, 0, PX, PY, '#171121');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const X = x * T, Y = y * T;
      if (di(x, y)) {
        const k = r();
        R(X, Y, 16, 16, k < 0.35 ? '#6c6670' : k < 0.72 ? '#78717c' : '#857d88');
        R(X, Y + 15, 16, 1, '#4c4652'); R(X + 15, Y, 1, 16, '#4c4652'); R(X, Y, 15, 1, '#99909c');
      } else if (di(x, y + 1) || di(x, y + 2)) {
        R(X, Y, 16, 16, '#7a4538');
        for (let j = 0; j < 16; j += 5) { R(X, Y + j, 16, 1, '#4f2a22'); R(X, Y + j + 1, 16, 1, '#9c5a48'); }
        if (di(x, y + 1)) R(X, Y + 12, 16, 4, '#2d1924'); else R(X, Y, 16, 3, '#e3b34f');
      } else if ([-1, 0, 1].some(i => [-1, 0, 1, 2].some(j => di(x + i, y + j)))) {
        R(X, Y, 16, 16, '#261a30'); R(X + 3, Y + 3, 10, 10, '#322340');
      }
    }
    // Lingkaran pelataran suci di ruang bos
    for (let a = 0; a < 6.28; a += 0.02) {
      R(Math.round(CX + Math.cos(a) * 66), Math.round(196 + Math.sin(a) * 46), 2, 2, '#e3b34f');
    }
    return c;
  }

  return {
    id: 'pura', nama: 'Halaman Pura Kuno', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu,
    malam: true, dungeon: true, gelap: 'rgba(24,10,36,.56)', terang: 92, desaAsal: 'girah', drawGround,
    tenang: s => s.quest >= 38,
    teksKalah: 'Ia siuman di gerbang pura. Lentera yang sudah terpecahkan tetap menyala.',
    npcs: [], chickens: [], sparkles: [],
    enemies: [
      { type: 'celuluk', x: 268, y: 576 },
      { type: 'celuluk', x: 436, y: 576 },
      { type: 'leak', x: 352, y: 516 },
    ],
    start: { x: CX, y: 876, dir: 'up' }, keluar: p => p.y > 56 * T - 6 ? 'setra' : null,
    saatMasuk(s) { langkah = 0; demoIdx = -1; demoT = 0; segarkan(s); },
    update(dt, api) {
      for (const l of lentera) if (l.o.kilau > 0) l.o.kilau = Math.max(0, l.o.kilau - dt);
      if (demoIdx >= 0 && (demoT -= dt) <= 0) {
        const idL = URUTAN[demoIdx];
        const l = lentera[idL];
        l.o.kilau = 0.55;
        api.nada(NADA_LENTERA[idL], NADA_LENTERA[idL], 0.35, 'triangle', 0.11);
        api.puff(l.x, l.y - 14, '#ffe08a', 10);
        demoIdx++;
        if (demoIdx >= URUTAN.length) demoIdx = -1;
        else demoT = 0.68;
      }
    },
    gambarBawah(g, time) {
      // Cincin kilau besar di lantai saat kentongan menunjukkan urutan lentera (mudah dibaca tanpa suara!)
      for (const l of lentera) if (l.o.kilau > 0) {
        g.strokeStyle = `rgba(255,224,138,${Math.min(1, l.o.kilau * 2)})`; g.lineWidth = 3;
        g.beginPath(); g.arc(l.x, l.y - 4, 20 + (0.55 - l.o.kilau) * 18, 0, Math.PI * 2); g.stroke();
      }
    },
    bos: {
      modul: null, pintu: pintuBos, nama: 'Calon Arang (Rangda)', selesai: s => s.quest >= 38,
      potret: Sprites.rangda.raung, potretKalah: Sprites.rangda.lemas,
      intro: [
        'Halaman pura diselimuti asap senja. Calon Arang berdiri dalam wujud Rangda dengan sorot mata penuh luka.',
        'Mereka memfitnah anakku, menutup pintu di hadapannya, lalu menyuruh anak asing datang menghakimiku?',
        'Jaka: "Ratna Manggali yang memintaku datang! Ia tidak ingin melihatmu terus tersiksa oleh amarah!"',
        'Barong melangkah di samping Jaka dan menyalakan perisai cahaya emas di lantai. "Berdirilah di dalam perisaiku lalu tebas saat kutukannya datang!"',
      ],
      menang: [
        'Cukup... perisai cahaya itu terasa hangat, bukan membakar.',
        'Ratna... ia benar-benar masih menungguku pulang?',
        'Jaka: "Ia menunggumu di Desa Girah, Ibu. Dan warga desa siap mendengar serta meminta maaf."',
        'Kabut wabah terangkat perlahan menuju langit senja. Amarah Calon Arang reda, dan Halaman Pura kembali tenang.',
      ],
      saatMenang(s) { s.quest = 38; },
    },
  };
})();
