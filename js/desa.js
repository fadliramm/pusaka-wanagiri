// Peta Desa Wanagiri: tanah, benda, dan warga.
const Desa = (() => {
  const T = Peta.T, W = 44, H = 34;
  const PX = W * T, PY = H * T;

  // ---------- JENIS TANAH ----------
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  fill(path, 20, 0, 21, 31);   // jalan utama utara-selatan
  fill(path, 4, 17, 42, 18);   // jalan barat-timur
  fill(path, 8, 14, 8, 17);    // rumah Jaka
  fill(path, 9, 15, 15, 16);   // halaman pandai besi
  fill(path, 26, 11, 26, 12); fill(path, 21, 12, 26, 12);
  fill(path, 9, 25, 9, 26); fill(path, 9, 26, 20, 26);
  fill(path, 26, 26, 26, 27); fill(path, 21, 27, 26, 27);
  fill(path, 13, 8, 13, 9); fill(path, 13, 9, 20, 9);
  fill(brick, 16, 14, 25, 20);

  for (let y = 0; y < H; y++) {
    const x = 31 + Math.round(Math.sin(y / 5));
    fill(water, x, y, x + 2, y);
  }
  fill(bridge, 30, 17, 34, 18);
  for (const y of [5, 10, 22, 27]) for (const x of [36, 40]) fill(sawah, x, y, x + 2, y + 3);

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const edge = (y <= 3 && x !== 20 && x !== 21) || y >= 32 || x <= 1 || x >= 43;
    if (edge || sawah[y][x] || (water[y][x] && !bridge[y][x])) solid[y][x] = 1;
  }

  // ---------- BENDA ----------
  const objects = [], walls = [], put = Peta.placer(objects, walls);

  const rumah = (name, tx, ty) => put(name, tx * T + 40, (ty + 4) * T + 1, [70, 26]);
  rumah('rumahMerah', 6, 10);
  rumah('rumahCokelat', 24, 7);
  rumah('rumahJerami', 7, 21);
  rumah('rumahCokelat', 24, 22);
  rumah('rumahJerami', 11, 4);

  put('gapuraKiri', 299, 76, [40, 18]);
  put('gapuraKanan', 373, 76, [40, 18]);
  put('pedati', 62, 292, [54, 12]);
  put('lapak', 388, 322, [52, 12]);
  put('papanInap', 446, 432, [6, 4]);
  const palang = put('palang', 336, 74, [34, 10]);
  put('beringin', 336, 290, [28, 12]);
  put('sumur', 278, 318, [26, 12]);
  put('tungku', 212, 236, [28, 16]);
  put('paron', 184, 246, [16, 8]);

  for (const [x, y] of [[262, 236], [410, 236], [262, 334], [410, 334], [286, 92], [386, 92]]) put('obor', x, y, [6, 4]);
  for (const [x, y] of [[92, 226], [103, 230], [470, 178], [102, 402], [470, 418], [262, 130]]) put('gentong', x, y, [10, 6]);
  for (let i = 0; i < 5; i++) put('pagar', 60 + i * 16, 452, [16, 6]);

  for (const [n, x, y] of [
    ['pohonA', 270, 384], ['pohonB', 462, 338], ['pohonA', 70, 130], ['pohonB', 232, 470],
    ['kelapa', 456, 250], ['kelapa', 40, 240], ['pohonA', 300, 180], ['pohonB', 382, 160], ['kelapa', 150, 488],
    ['pohonA', 452, 486], ['kelapa', 566, 330], ['kelapa', 566, 250], ['pohonA', 380, 480], ['pohonB', 150, 340],
  ]) put(n, x, y, [10, 6]);
  for (const [x, y] of [[230, 200], [380, 380], [60, 400], [180, 400], [440, 220], [120, 160], [300, 440], [400, 110]]) put('semak', x, y, [16, 6]);
  for (const [x, y] of [[250, 350], [486, 232], [56, 372], [360, 420], [476, 110]]) put('batu', x, y, [12, 6]);

  // Pepohonan rapat di pinggir desa
  const r = Sprites.rng(99);
  const tepi = (x, y) => {
    const tx = x / T;
    if (tx > 28.5 && tx < 35.5) return;         // sungai
    if (y < 90 && x > 262 && x < 410) return;   // gapura
    put(r() < 0.55 ? 'pohonA' : 'pohonB', x, y, null);
  };
  for (let x = 6; x < PX; x += 25) { tepi(x + r() * 6, 38 + r() * 5); tepi(x + 12, 60 + r() * 5); }
  for (let x = 6; x < PX; x += 25) { tepi(x + r() * 6, 526 + r() * 4); tepi(x + 12, 546 + r() * 8); }
  for (let y = 80; y < 520; y += 23) { tepi(8 + r() * 10, y); if (y < 260 || y > 310) tepi(PX - 4 + r() * 4, y); }

  // ---------- MENGGAMBAR TANAH ----------
  const petak = { W, H, path, water, brick, sawah, bridge };
  const drawGround = () => Peta.ground(petak, 'desa', R => {
    // Petak sawah
    for (const sy of [5, 10, 22, 27]) for (const sx of [36, 40]) {
      const x = sx * T, y = sy * T, w = 48, h = 64;
      R(x - 2, y - 2, w + 4, h + 4, '#8d6a3e'); R(x - 1, y - 2, w + 2, 1, '#b98e58');
      R(x, y, w, h, '#4f8a86'); R(x, y, w, 2, '#3a6a68');
      for (let j = 5; j < h - 2; j += 7) for (let i = 3; i < w - 2; i += 6) {
        R(x + i, y + j, 1, 4, '#5f9a3b'); R(x + i + 1, y + j - 2, 1, 5, '#8fc24d'); R(x + i + 2, y + j, 1, 3, '#6fab42');
      }
    }

    // Jembatan kayu
    R(30 * T - 4, 17 * T - 2, 5 * T + 8, 36, '#4e3222');
    for (let x = 30 * T - 4; x < 35 * T + 4; x += 5) { R(x, 17 * T, 4, 32, '#a87848'); R(x, 17 * T, 1, 32, '#c4955f'); }
    for (const y of [17 * T - 3, 19 * T - 1]) { R(30 * T - 4, y, 88, 3, '#7d5233'); R(30 * T - 4, y, 88, 1, '#c4955f'); }

  });

  // ---------- WARGA ----------
  // bicara(s) memilih percakapan menurut kemajuan cerita (s.quest, lihat game.js).
  // after() dijalankan setelah percakapan selesai.
  const npcs = [
    { id: 'empu', name: 'Empu Wira', x: 184, y: 262, dir: 'up', bicara(s) {
      if (s.quest === 0) return {
        lines: ['Jaka, kau sudah bangun rupanya.', 'Semalam keris pusaka kerajaan hilang dari keraton. Keris itu buatan leluhur kita, Nak.', 'Sejak itu, makhluk gaib mulai terlihat di tepi hutan.', 'Temuilah Mbok Randa di rumahnya, di timur laut alun-alun. Ia tahu banyak soal hutan.'],
        after() { s.quest = 1; },
      };
      if (s.quest === 1) return { lines: ['Rumah Mbok Randa ada di timur laut alun-alun. Hati-hati di jalan.'] };
      if (s.quest === 2) return {
        lines: ['Jadi Mbok Randa menyuruhmu ke candi? Sudah kuduga.', 'Bawalah golok ini. Ayah menempanya semalaman untukmu.', 'Jaka menerima Golok Wesi! Tekan Spasi untuk menebas.', 'Tunjukkan golok itu kepada prajurit di gapura utara, dan pulanglah dengan selamat.'],
        after() { s.quest = 3; s.golok = 1; },
      };
      if (s.quest === 7) return {
        lines: ['Keris pusaka! Kau berhasil, Nak!', 'Batu pamornya jantung hutan? Jadi cerita kakek buyutmu itu benar...', 'Leluhur kita mengambil sesuatu tanpa pernah meminta izin. Sudah waktunya kita mengembalikannya.', 'Ayah akan melepas batu itu dari bilahnya. Besok pagi, kita berdua mengantarnya ke candi.'],
        after() { s.quest = 8; },
      };
      if (s.quest === 8) return {
        lines: ['Batu pamor sudah kembali ke altar, Nak. Tapi Ayah melihat sesuatu yang aneh.', 'Di altar itu ada tiga lekuk. Dua lagi masih kosong!', 'Menurut catatan leluhur, satu batu dibawa ke pesisir dan satu lagi ke gunung.',
          'Buto Ijo juga bercerita. Yang membisikinya mencuri keris adalah Ki Durgasana, dukun keraton. Ia pasti mengincar ketiganya.', 'Pergilah ke Karang Segara sebelum terlambat. Pak Kusir di barat desa bisa mengantarmu dengan pedati.'],
        after() { s.quest = 9; },
      };
      if (s.quest === 26) return {
        lines: ['Jaka! Kau pulang... dan ketiga batu itu ada bersamamu.', 'Kabar dari Kotaraja sampai lebih dulu. Lihat, semua orang datang untuk menyambutmu.', 'Mereka datang dari pesisir, dari gunung, bahkan dari pelataran seribu candi. Buto Ijo juga ada di sini, dan tak seorang pun takut kepadanya.',
          'Ayo, Nak. Kita kembalikan batu-batu itu ke altar. Kali ini, bersama-sama.'],
        after() { s.quest = 27; },
      };
      if (s.golok === 1 && s.koin >= 20) return {
        lines: ['Koinmu sudah cukup untuk membeli baja pamor. Kemarikan golokmu.', 'Golok Wesi menjadi Golok Pamor! Tebasannya kini dua kali lebih kuat.'],
        after() { s.koin -= 20; s.golok = 2; },
      };
      if (s.quest === 27 && !s.bab5) return {
        lines: [
          'Jaka, syukurlah kau datang. Ada kabar dari Kotaraja — arca batu Ki Durgasana retak semalam.',
          'Dari celahnya keluar kabut dingin. Rupanya ulah dukun itu dulu melemahkan segel tua Batara Kala di seberang lautan.',
          'Kau sadar tidak, Nak? Siang hari makin cepat gelap akhir-akhir ini. Untuk menguatkan segel itu lagi, kita butuh tiga cahaya dari penjuru Nusantara: Cahaya Janji, Cahaya Welas, dan Cahaya Fajar.',
          'Mulailah dari Cahaya Janji di Danau Toba di Sumatra Utara. Temui Pak Kusir di barat desa — ia sudah menyiapkan perahu penyeberangan untukmu.',
        ],
        after() { s.bab5 = true; },
      };
      if (s.quest === 27 && s.bab5) return { lines: ['Temui Pak Kusir di barat desa untuk menyeberang ke Danau Toba, Nak. Cahaya Janji menunggu di sana.'] };
      if (s.quest >= 51) return { lines: ['Matahari pagi menyinari bengkel kita lagi, Nak. Kita hanya pandai besi biasa sekarang, tapi seluruh Nusantara punya pagi berkatmu.', 'Ayo bantu Ayah menempa cangkul untuk Pak Tani, atau jelajahi negeri sesukamu!'] };
      if (s.quest >= 45) return { lines: ['Ketiga cahaya Nusantara sudah bersamamu, Nak! Langit mulai gelap oleh gerhana — temui Pak Kusir untuk masuk ke Wanagiri dalam Gerhana sekarang juga!'] };
      if (s.quest >= 39) return { lines: ['Cahaya Janji dan Cahaya Welas sudah di tanganmu! Cahaya terakhir, Cahaya Fajar, menunggumu di Desa Sade, Lombok. Berlayarlah lewat Pak Kusir!'] };
      if (s.quest >= 33) return { lines: ['Cahaya Janji sudah bersamamu, Nak! Kini berlayarlah ke Desa Girah untuk mencari Cahaya Welas — kabarnya wabah senja sedang melanda desa itu.'] };
      if (s.quest >= 28) return { lines: ['Bagaimana kabar di Danau Toba, Nak? Jaga dirimu baik-baik di seberang sana.'] };
      if (s.quest >= 21) return { lines: ['Jaka! Syukurlah kau selamat. Semalam altar candi dirampok, dan Buto Ijo terluka saat menjaganya.', 'Batu pertama kini di tangan Ki Durgasana. Ia menuju Kotaraja.', 'Pak Kusir bisa mengantarmu ke sana. Hati-hatilah.'] };
      if (s.quest === 14) return { lines: ['Batu Pamor Samudra! Leluhur kita tidak salah mencatat.', 'Batu terakhir ada di gunung. Naiklah pedati ke Argasari, dan hati-hatilah, Nak.'] };
      if (s.golok === 1) return { lines: ['Kumpulkan 20 koin, nanti Ayah perkuat golokmu dengan baja pamor.'] };
      if (s.quest > 8) return { lines: ['Ayah bangga padamu, Nak. Bukan karena golokmu, tapi karena kau mau mendengarkan.'] };
      return { lines: ['Golok Pamor itu karya terbaik Ayah. Jaga baik-baik, Nak.'] };
    } },
    { id: 'mbok', name: 'Mbok Randa', x: 440, y: 192, dir: 'down', bicara(s) {
      if (s.quest === 0) return { lines: ['Jaka? Ayahmu mencarimu, Le. Ia ada di dekat tungkunya.'] };
      if (s.quest === 1) return {
        lines: ['Oh, Jaka anak Empu Wira. Kemarilah, Le.', 'Yang keluar dari hutan itu tuyul dan leak. Mereka gelisah karena pusaka tak lagi di tempatnya.', 'Dulu ada gadis bernama Timun Mas. Ia selamat dari raksasa berkat garam, terasi, dan biji timun.', 'Jejak pencurinya mengarah ke candi di utara hutan. Mintalah bekal kepada ayahmu sebelum berangkat.'],
        after() { s.quest = 2; },
      };
      if (s.quest === 5) return {
        lines: ['Tiga bekal si gadis emas? Itu garam, terasi, dan biji timun!', 'Kalau begitu, yang bersembunyi di dalam candi pastilah Buto Ijo.', 'Untung Mbok selalu menyimpannya. Bawalah ketiganya, Le.', 'Jaka menerima tiga bekal! Tekan 1 untuk biji timun, 2 untuk garam, 3 untuk terasi.', 'Kulit Buto Ijo sekeras batu. Golokmu baru mempan setelah ia terjerat salah satu bekal.'],
        after() { s.quest = 6; s.bekal = true; },
      };
      if (s.quest === 6) return { lines: ['Timun menjerat yang berlari, garam memadamkan yang menyala, terasi mengisap yang melompat. Ingat itu, Le.'] };
      if (s.quest === 7) return { lines: ['Kau selamat, Le! Cepat, tunjukkan keris itu kepada ayahmu.'] };
      if (s.quest >= 8) return { lines: ['Tadi pagi Mbok melihat Buto Ijo menyiram bunga di tepi hutan. Dunia memang penuh kejutan, Le.'] };
      return { lines: ['Tuyul suka mencuri koin lalu kabur. Kejar dan tebas, koinmu akan kembali.', 'Kalau leak menyemburkan api, menghindarlah atau tebas apinya.', 'Terluka? Air sumur desa bisa memulihkanmu.'] };
    } },
    { id: 'prajurit', name: 'Prajurit Gapura', x: 314, y: 94, dir: 'down', spear: true, bicara(s) {
      if (s.quest < 3) return { lines: ['Berhenti! Hutan di balik gapura ini sedang ditutup.', 'Terlalu berbahaya masuk tanpa senjata.'] };
      if (s.quest === 3) return {
        lines: ['Itu golok buatan Empu Wira? Baiklah, kau boleh lewat.', 'Kalau terluka parah, segeralah kembali ke desa.'],
        after() { s.quest = 4; bukaGapura(); },
      };
      if (s.quest >= 7) return { lines: ['Hutan mendadak tenang. Apa pun yang kau lakukan di sana, terima kasih, Jaka!'] };
      return { lines: ['Gapura terbuka untukmu. Tetap waspada di dalam hutan.'] };
    } },
    { id: 'saudagar', name: 'Bang Jafar', x: 388, y: 308, dir: 'down', range: 36, bicara(s) {
      const kenal = s.kenalPedagang;
      return {
        lines: kenal ? [s.quest >= 8 ? 'Kabar dari Karang Segara: ada kapal yang berubah jadi batu! Mau belanja sebelum kuceritakan sisanya?' : 'Selamat datang kembali! Silakan dilihat-lihat.']
          : ['Selamat datang di lapak Bang Jafar! Aku berdagang dari pesisir sampai kaki gunung.', 'Hutan sedang berbahaya, jadi bawalah makanan. Ini, satu pisang untuk perkenalan!', 'Tekan I untuk membuka tas, dan Q untuk cepat memakan bekalmu.'],
        senyap: kenal,
        after(api) { if (!kenal) { s.kenalPedagang = true; api.tas.tambah('pisang'); } api.tas.bukaToko('Lapak Bang Jafar', ['pisang', 'kelapa', 'nasi', 'jamu'], ['tas']); },
      };
    } },
    { id: 'nyai', name: 'Nyai Sekar', x: 404, y: 434, dir: 'down', bicara: s => Layanan.penginapan(s, 'Penginapan Nyai Sekar', 'Mampirlah ke penginapanku, Jaka. Tidur nyenyak membuat badan lebih tahan luka.') },
    { id: 'kusir', name: 'Pak Kusir', x: 98, y: 316, dir: 'down', bicara: s => Layanan.pedati(s, 'desa') },
    // Tamu yang datang setelah Kotaraja selamat
    { id: 'rubayah', name: 'Mak Rubayah', x: 290, y: 262, dir: 'down', muncul: s => s.quest === 26, bicara: () => ({ lines: ['Mak bawakan ikan bakar dari Karang Segara. Makan yang banyak, Nak. Badanmu kurus sekali.'] }) },
    { id: 'dayang', name: 'Dayang Sumbi', x: 384, y: 262, dir: 'down', muncul: s => s.quest === 26, bicara: () => ({ lines: ['Kutenun kain ini untukmu. Bukan kain fajar palsu, hanya selimut biasa. Itu lebih berguna.', 'Sangkuriang menitip salam. Ia sedang membalik perahunya, supaya anak-anak bisa bermain di sana.'] }) },
    { id: 'jonggrang', name: 'Roro Jonggrang', x: 364, y: 338, dir: 'down', muncul: s => s.quest === 26, bicara: () => ({ lines: ['Seribu tahun aku hanya melihat candi. Ternyata sawah jauh lebih indah.'] }) },
    { id: 'nara', name: 'Pak Nara', x: 312, y: 330, dir: 'down', muncul: s => s.quest === 26, bicara: () => ({ lines: ['Seluruh nelayan ingin ikut, tapi pedatinya tidak muat!'] }) },
    { id: 'petani', name: 'Pak Tani', x: 620, y: 322, dir: 'left', bicara(s) {
      if (s.kantong === 1) return {
        lines: ['Itu kantong uangku! Terima kasih banyak, Jaka!', 'Terimalah melati dari kebunku ini. Harumnya menguatkan badan.', 'Nyawa Jaka bertambah satu bunga melati!'],
        after() { s.kantong = 2; s.maks++; s.nyawa = s.maks; },
      };
      if (s.kantong === 2) return { lines: ['Berkat kau, aku bisa membeli bibit padi lagi. Semoga selamat selalu!'] };
      return { lines: ['Padi tahun ini tumbuh subur, syukurlah.', 'Tapi tadi malam ada anak kecil gundul mencuri kantong uangku!', 'Larinya ke barat hutan. Kalau ketemu, tolong bawakan kembali, ya.'] };
    } },
  ];

  function bukaGapura() {
    if (!palang.wall) return;
    objects.splice(objects.indexOf(palang), 1);
    walls.splice(walls.indexOf(palang.wall), 1);
    palang.wall = null;
  }

  // Benda yang bisa diperiksa
  const spots = [
    { name: 'Beringin Tua', x: 336, y: 292, range: 26, bicara: () => ({ lines: ['Beringin ini konon lebih tua dari kerajaan. Kain poleng melilit batangnya sebagai tanda hormat.'] }) },
    { name: 'Sumur Desa', x: 278, y: 318, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air sumur yang sejuk. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Airnya jernih dan dingin. Wajah Jaka terpantul di permukaannya.'] } },
    { name: 'Tungku Pandai Besi', x: 212, y: 238, range: 24, bicara: () => ({ lines: ['Bara api masih menyala. Di sinilah Empu Wira menempa keris.'] }) },
  ];

  // Buto Ijo ikut bertamu di akhir cerita
  let bertamu = false;
  const buto = Peta.penghalang(objects, walls, put('butoTamu', 420, 200, [34, 12])); buto.atur(false);
  spots.push({ name: 'Buto Ijo', x: 420, y: 202, range: 34, potret: Sprites.buto.jalan[0], lewati: () => !bertamu, bicara: () => ({ lines: ['Hrrm. Terlalu banyak orang. Terlalu banyak suara.', '...Tapi kuenya enak. Aku tinggal sebentar lagi.'] }) });

  const harta = Peta.harta(put, spots, [{ jenis: 'pisang', id: 'desa1', x: 226, y: 398 }]);

  const chickens = [[110, 262], [160, 280], [130, 430], [420, 440]].map(([x, y]) => ({ x, y, hx: x, hy: y }));

  return {
    id: 'desa', nama: 'Desa Wanagiri', T, W, H, PX, PY, solid, walls, objects, npcs, spots, chickens, drawGround, bukaGapura, harta, inap: { x: 424, y: 436, dir: 'down' },
    enemies: [], sparkles: Peta.kilau(petak, 90, r),
    start: { x: 136, y: 252, dir: 'down' }, desaAsal: 'desa', dari: { hutan: { x: 336, y: 54, dir: 'down' }, karang: { x: 116, y: 306, dir: 'right' }, argasari: { x: 116, y: 306, dir: 'right' }, kotaraja: { x: 116, y: 306, dir: 'right' }, toba: { x: 116, y: 306, dir: 'right' }, girah: { x: 116, y: 306, dir: 'right' }, sade: { x: 116, y: 306, dir: 'right' }, gerhana: { x: 116, y: 306, dir: 'right' } },
    keluar: p => p.y < 34 ? 'hutan' : null,
    saatMasuk(s) { bertamu = s.quest === 26; buto.atur(bertamu); },
  };
})();
