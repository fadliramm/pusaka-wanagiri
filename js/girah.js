// Bab 6 — Desa Girah: desa sunyi dilanda wabah senja, rumah adat Bali, bale kulkul, dan Ratna Manggali.
const Girah = (() => {
  const T = Peta.T, W = 48, H = 36, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  fill(path, 22, 0, 23, 27);
  fill(path, 5, 16, 41, 17);
  fill(path, 12, 11, 13, 16);
  fill(path, 35, 11, 36, 16);
  fill(path, 15, 18, 16, 24);
  fill(path, 32, 18, 33, 24);
  fill(brick, 19, 13, 26, 20);

  for (let x = 0; x < W; x++) {
    const tepi = 28 + Math.round(Math.sin(x / 8));
    fill(water, x, tepi, x, H - 1);
  }
  fill(bridge, 22, 27, 23, 31);

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (water[y][x] && !bridge[y][x]) solid[y][x] = 1;
    if ((y < 4 && (x < 21 || x > 24)) || x < 2 || x >= W - 2) solid[y][x] = 1;
  }

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  put('rumahBali', 148, 162, [66, 26]);
  put('rumahBali', 532, 162, [66, 26]);
  put('rumahBali', 178, 356, [66, 26]);
  put('rumahBali', 536, 356, [66, 26]);
  put('candiBentarKiri', 326, 86, [28, 16]);
  put('candiBentarKanan', 410, 86, [28, 16]);
  put('baleKulkul', 452, 232, [34, 16]);
  put('meru', 626, 238, [38, 18]);
  put('lapak', 298, 242, [44, 14]);
  put('papanInap', 506, 368, [12, 8]);
  put('sumur', 368, 294, [24, 12]);
  put('perahu', 302, 514, null);
  put('perahu', 442, 504, null);

  for (const [x, y] of [[318, 118], [418, 118], [284, 312], [452, 312]]) put('penjor', x, y, [8, 6]);
  for (const [x, y] of [[336, 218], [402, 218], [336, 332], [402, 332], [116, 246], [594, 246]]) put('obor', x, y, [6, 4]);
  for (const [x, y] of [[218, 174], [486, 174], [244, 364], [596, 364]]) put('gentong', x, y, [10, 6]);
  for (const [x, y] of [[88, 212], [254, 186], [678, 188], [76, 316], [682, 316], [92, 404], [648, 404]]) put('pohonA', x, y, [10, 6]);

  const r = Sprites.rng(606);
  for (let x = 10; x < PX; x += 24) {
    if (Math.abs(x - 368) < 52) continue;
    put('pohonC', x + r() * 6, 54 + r() * 6, null);
    put('pohonD', x + 10, 74 + r() * 5, null);
  }
  for (let y = 104; y < 440; y += 26) {
    put('pohonC', 12 + r() * 6, y, null);
    put('pohonD', PX - 12 - r() * 6, y, null);
  }

  // 3 Lentera Desa yang dinyalakan untuk memanggil Barong di quest 36
  const lenteraDesa = [
    { id: 'lg0', x: 266, y: 274, o: put('lenteraBali', 266, 274, [14, 10]) },
    { id: 'lg1', x: 472, y: 274, o: put('lenteraBali', 472, 274, [14, 10]) },
    { id: 'lg2', x: 368, y: 172, o: put('lenteraBali', 368, 172, [14, 10]) },
  ];
  function segarkanLentera(s) {
    for (const l of lenteraDesa) {
      const nyala = !!(s.lenteraDesa && s.lenteraDesa[l.id]) || s.quest >= 37;
      l.o.img = nyala ? Sprites.lenteraBaliNyala : Sprites.lenteraBaliMati;
      l.o.nyala = nyala;
    }
  }

  const npcs = [
    { id: 'pelautBali', name: 'Pak Ketut', x: 112, y: 248, dir: 'down', bicara: s => Layanan.pedati(s, 'girah') },
    { id: 'made', name: 'Tetua Made', x: 392, y: 264, dir: 'down', bicara(s) {
      if (s.quest <= 34) return {
        lines: [
          'Selamat datang di Desa Girah, Nak. Maaf desa kami sunyi sekali — tiap senja wabah dingin turun dari hutan beringin.',
          'Banyak warga menuding Calon Arang yang mengirim wabah dari pura kuno di utara.',
          'Putrinya, Ratna Manggali, tinggal seorang diri di rumah barat daya. Tak ada warga yang berani menyapanya lagi.',
          'Temuilah Ratna dulu, Jaka. Hati orang tua ini merasa ada luka lama yang belum pernah kami dengar.',
        ],
        after() { s.quest = 35; },
      };
      if (s.quest === 35) return { lines: ['Rumah Ratna Manggali ada di barat daya desa. Tolong bicara baik-baik dengannya.'] };
      if (s.quest === 36) return { lines: ['Kau butuh obat penawar dan cahaya Barong? Carilah 3 bahan penawar di Setra Beringin di utara, lalu nyalakan ketiga lentera desa ini!'] };
      if (s.quest === 37) return { lines: ['Barong sudah bangun menjaga alun-alun! Pergilah bersamanya menuju Pura Kuno di ujung utara Setra Beringin.'] };
      if (s.quest === 38) return {
        lines: [
          'Kabut wabah lenyap seketika... dan Ratna datang berdiri di depan alun-alun.',
          'Tetua Made melangkah perlahan menghampiri Ratna Manggali dengan kepala tertunduk. "Maafkan kami semua, Ratna. Kami ikut menyakiti ibumu dengan desas-desus."',
          'Jaka: "Calon Arang tidak menginginkan malapetaka, Tetua. Ia hanya ingin putrinya tidak lagi sendirian."',
          'Di atas bale kulkul, seberkas sinar hangat keemasan turun menyelimuti desa lalu meresap ke telapak tangan Jaka.',
          'Jaka menerima Cahaya Welas!',
        ],
        after() { s.quest = 39; s.cahayaWelas = true; },
      };
      return { lines: ['Desa Girah kembali hidup, Jaka. Sekarang tiap sore warga datang membantu Ratna merangkai bunga di halamannya.'] };
    } },
    { id: 'ratna', name: 'Ratna Manggali', x: 178, y: 390, dir: 'down', bicara(s) {
      if (s.quest < 35) return { lines: ['Kau tidak takut bicara denganku? Semua orang di desa ini selalu menjauh begitu melihatku...'] };
      if (s.quest === 35) return {
        lines: [
          'Terima kasih mau menemuiku, Jaka. Ibuku, Calon Arang, sebenarnya bukan orang jahat.',
          'Ia hanya hancur hatinya melihatku dikucilkan dan difitnah bertahun-tahun, sampai amarahnya berubah menjadi wabah.',
          'Aku ingin menghentikannya sebelum semuanya terlambat. Tolong kumpulkan 3 bahan penawar di Setra Beringin di utara.',
          'Lalu nyalakan tiga lentera suci di desa ini agar Barong pelindung desa terbangun untuk melindungimu dari kutukan Ibu.',
        ],
        after() { s.quest = 36; },
      };
      if (s.quest === 36) {
        const lNyala = lenteraDesa.filter(l => s.lenteraDesa && s.lenteraDesa[l.id]).length;
        if (s.penawar >= 3 && lNyala >= 3) return {
          lines: [
            'Ketiga bahan penawar sudah terkumpul, dan semua lentera desa menyala terang!',
            'Lihat di utara alun-alun — Barong telah bangkit! Bicaralah dengannya, lalu masuklah ke Pura Kuno di utara Setra Beringin.',
            'Jaka: "Aku berjanji akan menenangkan ibumu tanpa melukainya, Ratna."',
          ],
          after() { s.quest = 37; },
        };
        return { lines: [`Kumpulkan 3 bahan penawar di Setra Beringin (${s.penawar || 0}/3) dan nyalakan 3 lentera desa (${lNyala}/3), lalu kembali padaku.`] };
      }
      if (s.quest === 37) return { lines: ['Barong sudah menunggumu! Tolong lindungi dirimu di balik perisai cahayanya saat menghadapi ibuku.'] };
      if (s.quest === 38) return { lines: ['Ibu sudah tenang... terima kasih, Jaka! Tetua Made dan para warga menunggumu di alun-alun.'] };
      return { lines: ['Untuk pertama kalinya sejak kecil, para tetangga tersenyum saat berpapasan denganku. Cahaya Welas pantas bersamamu, Jaka.'] };
    } },
    { id: 'barong', name: 'Barong', x: 368, y: 196, dir: 'down', muncul: s => s.quest >= 37, bicara(s) {
      if (s.quest === 37) return { lines: ['Cahaya lentera desa membangunkanku, Jaka. Aku akan mendampingimu di Halaman Pura Kuno.', 'Saat kutukan Calon Arang meluncur, berdirilah di dalam perisai cahayaku lalu tebas tepat waktu untuk memantulkannya!'] };
      return { lines: ['Keseimbangan desa telah pulih. Selama warga saling menjaga dengan welas asih, aku akan terus berjaga.'] };
    } },
    { id: 'niluh', name: 'Ni Luh', x: 298, y: 260, dir: 'down', range: 36, bicara(s) {
      if (!s.kambojaBerkah && s.kamboja >= 3) return {
        lines: [
          'Tiga bunga kamboja suci! Harumnya menenangkan seluruh halaman lapakku.',
          'Terimalah ramuan bunga ini, Jaka — tenagamu akan semakin kuat menghadapi malam!',
          'Nyawa Jaka bertambah satu bunga melati!',
        ],
        after() { s.kambojaBerkah = true; s.maks++; s.nyawa = s.maks; },
      };
      return {
        lines: [s.kambojaBerkah ? 'Silakan beli sate lilit, wedang, atau jamu hangat sebelum berangkat, Jaka!' : `Silakan dilihat daganganku! Oh ya, kalau kau menemukan 3 bunga kamboja suci di Girah, Setra, dan Pura (${s.kamboja || 0}/3), bawalah kemari ya.`],
        senyap: true,
        after(api) { api.tas.bukaToko('Lapak Ni Luh', ['sate', 'nasi', 'wedang', 'jamu'], ['rompi', 'terompah', 'tas']); },
      };
    } },
    { id: 'komang', name: 'Bli Komang', x: 536, y: 392, dir: 'down', bicara: s => Layanan.penginapan(s, 'Penginapan Bli Komang', 'Senja di Girah terasa dingin sekali. Tidurlah semalam supaya badanmu segar.') },
  ];

  const spots = [
    { name: 'Sumur Girah', x: 368, y: 306, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air sumur suci Girah. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Air sumur jernih memantulkan cahaya lentera senja.'] } },
    { name: 'Bale Kulkul Desa', x: 452, y: 242, range: 26, bicara: () => ({ lines: ['Kentongan kayu besar. Warga biasanya memukulnya untuk memberi tanda bahaya atau berkumpul bersama.'] }) },
    ...lenteraDesa.map(l => ({
      name: 'Lentera Desa', x: l.x, y: l.y + 4, range: 24,
      aksi(s, api) {
        if (!s.lenteraDesa) s.lenteraDesa = {};
        if (s.lenteraDesa[l.id] || s.quest >= 37) return false;
        if (s.quest < 36) { api.pesan('Temui Tetua Made dan Ratna Manggali terlebih dahulu.', 2.2); return true; }
        s.lenteraDesa[l.id] = true;
        segarkanLentera(s);
        api.bunyi('genta'); api.puff(l.x, l.y - 12, '#ffe08a', 8);
        const n = lenteraDesa.filter(q => s.lenteraDesa[q.id]).length;
        api.pesan(n >= 3 ? 'Semua lentera desa menyala! Kembali kepada Ratna Manggali!' : `Lentera desa menyala! (${n} dari 3)`, 2.8);
        api.simpan();
        return true;
      },
      bicara: () => ({ lines: ['Lentera desa ini sudah menyala hangat mengusir kabut senja.'] }),
    })),
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'kamboja', id: 'kamboja1', x: 632, y: 368 },
    { jenis: 'peti', id: 'girahA', x: 98, y: 368, koin: 40 },
    { jenis: 'pisang', id: 'girah1', x: 246, y: 374 },
  ]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'girah', nama: 'Desa Girah', T, W, H, PX, PY, solid, walls, objects, npcs, spots, harta,
    chickens: [[228, 304], [462, 326]].map(([x, y]) => ({ x, y, hx: x, hy: y })),
    enemies: [], sparkles: Peta.kilau(petak, 70, r), desaAsal: 'girah', inap: { x: 516, y: 398, dir: 'down' },
    start: { x: 112, y: 272, dir: 'right' }, dari: { setra: { x: 368, y: 34, dir: 'down' } },
    keluar: p => p.y < 14 ? 'setra' : null,
    saatMasuk(s) { if (s.quest === 33) s.quest = 34; segarkanLentera(s); },
    drawGround: () => Peta.ground(petak, 'desa', R => { Peta.papan(R, 22, 27, 23, 31); }),
  };
})();
