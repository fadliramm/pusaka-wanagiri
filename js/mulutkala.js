// Bab 8 — Mulut Batara Kala: teka-teki membawa cahaya dari lentera ke lentera sebelum padam, lalu bos akhir Batara Kala.
const MulutKala = (() => {
  const T = Peta.T, W = 44, H = 58, PX = W * T, PY = H * T, CX = 352;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const lantai = grid(), solid = grid();

  fill(lantai, 18, 48, 25, 56); // ruang masuk selatan
  fill(lantai, 21, 44, 22, 48);
  fill(lantai, 11, 29, 32, 43); // ruang teka-teki lentera berantai
  fill(lantai, 21, 20, 22, 28); // lorong menuju ruang bos
  fill(lantai, 12, 4, 31, 19);  // ruang bos Batara Kala (x=192..512, y=64..320)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!lantai[y][x]) solid[y][x] = 1;

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  const pintuBos = Peta.penghalang(objects, walls, put('pintuBatu', CX, 386, [32, 16]));

  // ---------- TEKA-TEKI MEMBAWA CAHAYA DARI LENTERA KE LENTERA SEBELUM PADAM ----------
  const LAMA_BARA = 7.5;
  const lenteraInduk = { x: CX, y: 668, o: put('lenteraKala', CX, 668, [14, 10]) };
  lenteraInduk.o.img = Sprites.lenteraKalaNyala;
  lenteraInduk.o.nyala = true;

  const lenteraRantai = [
    { idx: 0, nama: 'Lentera Cahaya Barat', x: 222, y: 586, o: put('lenteraKala', 222, 586, [14, 10]) },
    { idx: 1, nama: 'Lentera Cahaya Timur', x: 482, y: 586, o: put('lenteraKala', 482, 586, [14, 10]) },
    { idx: 2, nama: 'Lentera Cahaya Utara', x: CX, y: 498, o: put('lenteraKala', CX, 498, [14, 10]) },
  ];

  put('gerbangKala', CX, 404, null);
  put('lesung', 256, 304, [46, 12]);
  put('gongBesar', 448, 304, [32, 12]);
  put('gentong', 416, 836, [10, 6]);

  for (const [x, y] of [[296, 822], [408, 822], [220, 286], [484, 286], [220, 112], [484, 112]]) {
    put('oborCandi', x, y, [8, 4]); lampu.push({ x, y: y - 22, r: 58 });
  }
  lampu.push({ x: lenteraInduk.x, y: lenteraInduk.y - 16, r: 72 });

  let baraT = 0, nyalaSementara = [false, false, false];
  function segarkan(s) {
    for (let i = 0; i < 3; i++) {
      const nyala = s.lenteraKala || nyalaSementara[i];
      lenteraRantai[i].o.img = nyala ? Sprites.lenteraKalaNyala : Sprites.lenteraKalaMati;
      lenteraRantai[i].o.nyala = nyala;
    }
    pintuBos.atur(!s.lenteraKala);
  }

  const spots = [
    { name: 'Gentong Air Suci', x: 416, y: 838, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air suci. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Air suci terakhir sebelum menghadapi Batara Kala.'] } },
    { name: 'Lentera Induk', x: lenteraInduk.x, y: lenteraInduk.y + 4, range: 28,
      aksi(s, api) {
        if (s.lenteraKala) return false;
        baraT = LAMA_BARA;
        api.bunyi('sehat'); api.puff(lenteraInduk.x, lenteraInduk.y - 12, '#ffe88a', 12);
        api.pesan('Cahaya di tanganmu menyala! Cepat nyalakan Lentera Barat, Timur, dan Utara sebelum padam!', 3.2);
        return true;
      },
      bicara: () => ({ lines: ['Lentera Induk menyala terang. Gerbang Kepala Kala sudah terbuka!'] }),
    },
    ...lenteraRantai.map(l => ({
      name: l.nama, x: l.x, y: l.y + 4, range: 28,
      aksi(s, api) {
        if (s.lenteraKala) return false;
        if (baraT <= 0) {
          api.pesan('Ambil cahaya dari Lentera Induk di selatan dulu (E), lalu cepat nyalakan lentera ini!', 2.8);
          return true;
        }
        nyalaSementara[l.idx] = true;
        baraT = LAMA_BARA; // isi ulang waktu bara saat menyalakan tiap lentera!
        api.bunyi('genta'); api.puff(l.x, l.y - 12, '#ffe88a', 12);
        if (nyalaSementara.every(Boolean)) {
          s.lenteraKala = true;
          if (s.quest < 49) s.quest = 49;
          baraT = 0;
          api.bunyi('penting'); api.guncang(0.28);
          api.pesan('Ketiga lentera menyala serentak! Gerbang Kepala Kala terbuka!', 3.4);
        } else {
          const n = nyalaSementara.filter(Boolean).length;
          api.pesan(`Lentera menyala (${n}/3)! Waktu cahaya terisi ulang — lanjut ke lentera berikutnya!`, 2.4);
        }
        segarkan(s); api.simpan();
        return true;
      },
      bicara: () => ({ lines: ['Lentera cahaya menyala terang menembus gerhana.'] }),
    })),
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'peti', id: 'kalaA', x: 204, y: 654, koin: 65 },
    { jenis: 'peti', id: 'kalaB', x: 496, y: 654, barang: 'jamu', n: 2 },
  ]);

  function drawGround() {
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d'), r = Sprites.rng(828);
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const di = (x, y) => y >= 0 && y < H && x >= 0 && x < W && lantai[y][x];
    R(0, 0, PX, PY, '#09091a');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const X = x * T, Y = y * T;
      if (di(x, y)) {
        const k = r();
        R(X, Y, 16, 16, k < 0.35 ? '#3b374d' : k < 0.72 ? '#454059' : '#4f4a66');
        R(X, Y + 15, 16, 1, '#262336'); R(X + 15, Y, 1, 16, '#262336');
      } else if (di(x, y + 1) || di(x, y + 2)) {
        R(X, Y, 16, 16, '#2e2742');
        for (let j = 0; j < 16; j += 5) { R(X, Y + j, 16, 1, '#1a1529'); R(X, Y + j + 1, 16, 1, '#443a61'); }
        if (di(x, y + 1)) R(X, Y + 12, 16, 4, '#120e1f'); else R(X, Y, 16, 3, '#ffd766');
      } else if ([-1, 0, 1].some(i => [-1, 0, 1, 2].some(j => di(x + i, y + j)))) {
        R(X, Y, 16, 16, '#151226');
      }
    }
    // Lingkaran cincin gerhana emas di ruang bos
    for (let a = 0; a < 6.28; a += 0.02) {
      R(Math.round(CX + Math.cos(a) * 68), Math.round(196 + Math.sin(a) * 48), 2, 2, '#f2c55c');
    }
    return c;
  }

  return {
    id: 'mulutkala', nama: 'Mulut Batara Kala', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu,
    malam: true, dungeon: true, gelap: 'rgba(6,6,20,.62)', terang: 88, desaAsal: 'gerhana', drawGround,
    tenang: s => s.quest >= 50,
    teksKalah: 'Ia siuman di mulut gerbang gerhana. Bila ketiga lentera sudah menyala, gerbang tetap terbuka.',
    npcs: [], chickens: [], sparkles: [],
    enemies: [
      { type: 'bayangKala', x: 268, y: 540 },
      { type: 'bayangKala', x: 436, y: 540 },
    ],
    start: { x: CX, y: 876, dir: 'up' }, keluar: p => p.y > 56 * T - 6 ? 'jalanlangit' : null,
    saatMasuk(s) { baraT = 0; nyalaSementara = [false, false, false]; segarkan(s); },
    update(dt, api) {
      if (!api.main() || api.S.lenteraKala) return;
      if (baraT > 0) {
        baraT -= dt;
        if (baraT <= 0) {
          baraT = 0; nyalaSementara = [false, false, false];
          segarkan(api.S);
          api.bunyi('luka');
          api.pesan('Cahaya di tanganmu padam! Ambil cahaya lagi dari Lentera Induk di selatan.', 2.6);
        }
      }
    },
    gambarBawah(g, time) {
      if (baraT > 0 && typeof WANAGIRI !== 'undefined') {
        const p = WANAGIRI.player, rasio = Math.max(0, baraT / LAMA_BARA);
        g.strokeStyle = '#ffd766'; g.lineWidth = 2.5;
        g.beginPath(); g.arc(p.x, p.y - 4, 14 + rasio * 10, -Math.PI / 2, -Math.PI / 2 + rasio * Math.PI * 2); g.stroke();
      }
    },
    bos: {
      modul: null, pintu: pintuBos, nama: 'Batara Kala', selesai: s => s.quest >= 50,
      potret: Sprites.kala.raung, potretKalah: Sprites.kala.lemas,
      intro: [
        'Cincin emas gerhana berkilau di ruang gelap. Wujud agung Batara Kala tampak menelan sinar matahari!',
        'Segel kalian retak karena keserakahan manusia sendiri! Mengapa aku harus mengembalikan pagi?',
        'Jaka: "Kami datang untuk memperbaiki kesalahan itu! Dengarlah suara lesung dan gong warga dari seluruh Nusantara!"',
        'Tebaslah tepat saat lingkaran cahaya di lantai menutup masuk ke cincin emas mengikuti irama lesung dan gong!',
      ],
      menang: [
        'Guh...! Dentuman lesung dan gong dari seluruh penjuru bumi... tak tertahankan!',
        'Cahaya matahari perlahan memancar keluar dari mulut Batara Kala, menyapu gelap gerhana.',
        'Jaka: "Segel ini akan kami tutup dengan benar. Tidak ada lagi yang akan mencuri atau menyimpan kuncinya demi nama besar."',
        'Batara Kala mengangguk khidmat lalu surut kembali ke balik awan. Pulanglah ke Wanagiri dan temui Empu Wira untuk menutup segel!',
      ],
      saatMenang(s) { s.quest = 50; },
    },
  };
})();
